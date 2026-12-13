import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { ProtectedRoute } from '@/components/ProtectedRoute'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<h1>Page de connexion</h1>} />
        <Route
          path="/benevole"
          element={
            <ProtectedRoute role="BENEVOLE">
              <h1>Espace bénévole</h1>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="ADMIN">
              <h1>Espace admin</h1>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>,
  )
}

function setSession(role: 'BENEVOLE' | 'ASSOCIATION' | 'ADMIN') {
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

    expect(
      await screen.findByRole('heading', { name: 'Page de connexion' }),
    ).toBeInTheDocument()
  })

  it('autorise un utilisateur avec le bon rôle', async () => {
    setSession('ADMIN')

    renderAt('/admin')

    expect(
      await screen.findByRole('heading', { name: 'Espace admin' }),
    ).toBeInTheDocument()
  })

  it('redirige un utilisateur vers son propre espace si le rôle ne correspond pas', async () => {
    setSession('BENEVOLE')

    renderAt('/admin')

    expect(
      await screen.findByRole('heading', { name: 'Espace bénévole' }),
    ).toBeInTheDocument()
  })
})
