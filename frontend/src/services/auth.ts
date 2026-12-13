import axios from 'axios'
import { api, AUTH_TOKEN_STORAGE_KEY } from '@/services/api'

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

const ROLE_STORAGE_KEY = 'userRole'
const NAME_STORAGE_KEY = 'userName'

export const ROLE_HOME_PATH: Record<Role, string> = {
  BENEVOLE: '/benevole',
  ASSOCIATION: '/association',
  ADMIN: '/admin',
}

export function saveSession(session: LoginResponse) {
  sessionStorage.setItem(AUTH_TOKEN_STORAGE_KEY, session.accessToken)
  sessionStorage.setItem(ROLE_STORAGE_KEY, session.role)
  sessionStorage.setItem(NAME_STORAGE_KEY, session.nom)
}

export function clearSession() {
  sessionStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
  sessionStorage.removeItem(ROLE_STORAGE_KEY)
  sessionStorage.removeItem(NAME_STORAGE_KEY)
}

export function getToken() {
  return sessionStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
}

export function getRole(): Role | null {
  const role = sessionStorage.getItem(ROLE_STORAGE_KEY)
  return role === 'BENEVOLE' || role === 'ASSOCIATION' || role === 'ADMIN'
    ? role
    : null
}

export function getUserName() {
  return sessionStorage.getItem(NAME_STORAGE_KEY)
}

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
