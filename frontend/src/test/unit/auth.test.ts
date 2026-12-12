import { beforeEach, describe, expect, it } from 'vitest'
import {
  clearSession,
  getLoginError,
  getRole,
  getUserName,
  homePathForRole,
  isAuthenticated,
  logout,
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

  it('renvoie un message générique pour des identifiants invalides', () => {
    expect(getLoginError({ isAxiosError: true, response: { status: 401 } })).toBe(
      'Identifiants invalides.',
    )
    expect(getLoginError({ isAxiosError: true })).toBe(
      'Impossible de contacter le serveur. Réessayez.',
    )
  })

  it('vide la session sans erreur', () => {
    clearSession()
    expect(isAuthenticated()).toBe(false)
  })
})
