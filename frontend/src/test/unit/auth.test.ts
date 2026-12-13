import type { AxiosResponse } from 'axios'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/services/api'
import {
  clearSession,
  getLoginError,
  getRole,
  getUserName,
  homePathForRole,
  isAuthenticated,
  login,
  logout,
  roleHomePath,
  saveSession,
  type LoginResponse,
} from '@/services/auth'

const session: LoginResponse = {
  accessToken: 'un-token',
  tokenType: 'Bearer',
  expiresIn: 1800,
  role: 'BENEVOLE',
  nom: 'Utilisateur Test',
}

describe('service d’authentification', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    sessionStorage.clear()
  })

  it('enregistre puis expose la session courante', () => {
    saveSession(session)

    expect(isAuthenticated()).toBe(true)
    expect(getRole()).toBe('BENEVOLE')
    expect(getUserName()).toBe('Utilisateur Test')
  })

  it('supprime le token et les informations à la déconnexion', () => {
    saveSession(session)
    logout()

    expect(isAuthenticated()).toBe(false)
    expect(getRole()).toBeNull()
    expect(getUserName()).toBeNull()
    expect(sessionStorage.getItem('accessToken')).toBeNull()
  })

  it('ignore un rôle inconnu', () => {
    sessionStorage.setItem('accessToken', 'un-token')
    sessionStorage.setItem('userRole', 'SUPER_ADMIN')

    expect(getRole()).toBeNull()
    expect(isAuthenticated()).toBe(false)
  })

  it('associe chaque rôle à son espace', () => {
    expect(homePathForRole('BENEVOLE')).toBe('/benevole')
    expect(homePathForRole('ASSOCIATION')).toBe('/association')
    expect(homePathForRole('ADMIN')).toBe('/admin')
  })

  it('renvoie la racine du rôle courant ou la page de connexion', () => {
    expect(roleHomePath()).toBe('/login')

    saveSession(session)

    expect(roleHomePath()).toBe('/benevole')
  })

  it('connecte l’utilisateur et enregistre la session', async () => {
    const post = vi
      .spyOn(api, 'post')
      .mockResolvedValue({ data: session } as AxiosResponse<LoginResponse>)

    const result = await login({
      email: 'benevole@example.com',
      password: 'Test123456!',
    })

    expect(post).toHaveBeenCalledWith('/auth/login', {
      email: 'benevole@example.com',
      password: 'Test123456!',
    })
    expect(result).toEqual(session)
    expect(isAuthenticated()).toBe(true)
    expect(sessionStorage.getItem('accessToken')).toBe('un-token')
  })

  it('renvoie un message générique pour des identifiants invalides', () => {
    expect(getLoginError({ isAxiosError: true, response: { status: 401 } })).toBe(
      'Identifiants invalides.',
    )
    expect(getLoginError({ isAxiosError: true })).toBe(
      'Impossible de contacter le serveur. Réessayez.',
    )
    expect(getLoginError(new Error('boom'))).toBe(
      'Une erreur est survenue. Réessayez.',
    )
  })

  it('vide la session sans erreur', () => {
    clearSession()
    expect(isAuthenticated()).toBe(false)
  })
})
