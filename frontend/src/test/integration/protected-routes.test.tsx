import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { homePathForRole, type Role } from '@/services/auth'

const roleRoutes = [
  { role: 'BENEVOLE', path: '/benevole', heading: 'Espace bénévole' },
  { role: 'ASSOCIATION', path: '/association', heading: 'Espace association' },
  { role: 'ADMIN', path: '/admin', heading: 'Espace admin' },
] as const

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<h1>Page de connexion</h1>} />
        {roleRoutes.map(({ role, path: routePath, heading }) => (
          <Route
            key={routePath}
            path={routePath}
            element={
              <ProtectedRoute role={role}>
                <h1>{heading}</h1>
              </ProtectedRoute>
            }
          />
        ))}
      </Routes>
    </MemoryRouter>,
  )
}

function setSession(role: Role) {
  sessionStorage.setItem('accessToken', 'jwt-test')
  sessionStorage.setItem('userRole', role)
  sessionStorage.setItem('userName', 'Utilisateur Test')
}

describe('routes protégées (intégration)', () => {
  afterEach(() => {
    sessionStorage.clear()
  })

  it('redirige un visiteur non connecté vers la page de connexion', async () => {
    renderAt('/admin')

    expect(await screen.findByRole('heading', { name: 'Page de connexion' })).toBeInTheDocument()
  })

  it.each(roleRoutes)('autorise le rôle $role dans son espace', async ({ role, path, heading }) => {
    setSession(role)

    renderAt(path)

    expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument()
  })

  it('redirige un rôle incorrect vers son propre espace', async () => {
    setSession('BENEVOLE')

    renderAt('/admin')

    expect(await screen.findByRole('heading', { name: 'Espace bénévole' })).toBeInTheDocument()
    expect(homePathForRole('BENEVOLE')).toBe('/benevole')
  })
})
