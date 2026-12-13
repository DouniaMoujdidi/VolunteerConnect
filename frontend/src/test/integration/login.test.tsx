import { fireEvent, render, screen } from '@testing-library/react'
import type { AxiosResponse } from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LoginPage } from '@/pages/public/LoginPage'
import { api } from '@/services/api'
import type { LoginResponse } from '@/services/auth'

const session: LoginResponse = {
  accessToken: 'jwt-test',
  tokenType: 'Bearer',
  expiresIn: 1800,
  role: 'BENEVOLE',
  nom: 'Bénévole Test',
}

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/benevole" element={<h1>Espace bénévole</h1>} />
        <Route path="/" element={<h1>Accueil</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

function submit(email: string, password: string) {
  fireEvent.change(screen.getByPlaceholderText('Adresse e-mail'), {
    target: { value: email },
  })
  fireEvent.change(screen.getByPlaceholderText('Mot de passe'), {
    target: { value: password },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
}

describe('connexion (intégration)', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    sessionStorage.clear()
  })

  it('redirige vers l’espace du rôle après une connexion réussie', async () => {
    const post = vi
      .spyOn(api, 'post')
      .mockResolvedValue({ data: session } as AxiosResponse<LoginResponse>)

    renderLogin()
    submit('benevole@example.com', 'Test123456!')

    expect(
      await screen.findByRole('heading', { name: 'Espace bénévole' }),
    ).toBeInTheDocument()
    expect(post).toHaveBeenCalledWith('/auth/login', {
      email: 'benevole@example.com',
      password: 'Test123456!',
    })
    expect(sessionStorage.getItem('accessToken')).toBe('jwt-test')
    expect(sessionStorage.getItem('userRole')).toBe('BENEVOLE')
  })

  it('affiche un message générique et reste sur la page si les identifiants sont invalides', async () => {
    vi.spyOn(api, 'post').mockRejectedValue({
      isAxiosError: true,
      response: { status: 401 },
    })

    renderLogin()
    submit('benevole@example.com', 'MauvaisMotDePasse')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Identifiants invalides.',
    )
    expect(
      screen.getByRole('button', { name: 'Se connecter' }),
    ).toBeInTheDocument()
    expect(sessionStorage.getItem('accessToken')).toBeNull()
  })

  it('redirige un utilisateur déjà connecté vers son espace', async () => {
    sessionStorage.setItem('accessToken', 'jwt-test')
    sessionStorage.setItem('userRole', 'BENEVOLE')
    sessionStorage.setItem('userName', 'Bénévole Test')

    renderLogin()

    expect(
      await screen.findByRole('heading', { name: 'Espace bénévole' }),
    ).toBeInTheDocument()
  })
})
