import axios from 'axios'
import {
  api,
  AUTH_NAME_STORAGE_KEY,
  AUTH_ROLE_STORAGE_KEY,
  AUTH_TOKEN_STORAGE_KEY,
} from '@/services/api'

// Rôles métier alignés avec le backend (source de vérité : enum Role côté API).
export type Role = 'BENEVOLE' | 'ASSOCIATION' | 'ADMIN'

export type LoginPayload = {
  email: string
  password: string
}

export type LoginResponse = {
  accessToken: string
  tokenType: string
  expiresIn: number
  role: Role
  nom: string
}

// Table de routage par rôle : ajouter un espace = une entrée ici + une route protégée.
export const ROLE_HOME_PATH: Record<Role, string> = {
  BENEVOLE: '/benevole',
  ASSOCIATION: '/association',
  ADMIN: '/admin',
}

export function saveSession(session: LoginResponse) {
  sessionStorage.setItem(AUTH_TOKEN_STORAGE_KEY, session.accessToken)
  sessionStorage.setItem(AUTH_ROLE_STORAGE_KEY, session.role)
  sessionStorage.setItem(AUTH_NAME_STORAGE_KEY, session.nom)
}

export function clearSession() {
  sessionStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
  sessionStorage.removeItem(AUTH_ROLE_STORAGE_KEY)
  sessionStorage.removeItem(AUTH_NAME_STORAGE_KEY)
}

export function getToken() {
  return sessionStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
}

// Garde-fou : un rôle inconnu est traité comme absent (session invalide).
export function getRole(): Role | null {
  const role = sessionStorage.getItem(AUTH_ROLE_STORAGE_KEY)
  return role === 'BENEVOLE' || role === 'ASSOCIATION' || role === 'ADMIN' ? role : null
}

export function getUserName() {
  return sessionStorage.getItem(AUTH_NAME_STORAGE_KEY)
}

// Authentifié = token présent ET rôle valide (évite les états partiels/corrompus).
export function isAuthenticated() {
  return Boolean(getToken() && getRole())
}

export function homePathForRole(role: Role) {
  return ROLE_HOME_PATH[role]
}

export function roleHomePath() {
  const role = getRole()
  return role ? homePathForRole(role) : '/login'
}

export async function login(payload: LoginPayload) {
  const { data } = await api.post<LoginResponse>('/auth/login', payload)
  saveSession(data)
  return data
}

export function logout() {
  clearSession()
}

export function getLoginError(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response
      ? 'Identifiants invalides.'
      : 'Impossible de contacter le serveur. Réessayez.'
  }
  return 'Une erreur est survenue. Réessayez.'
}
