import axios from 'axios'

// Clés de session centralisées pour éviter les divergences entre services/intercepteurs.
export const AUTH_TOKEN_STORAGE_KEY = 'accessToken'
export const AUTH_ROLE_STORAGE_KEY = 'userRole'
export const AUTH_NAME_STORAGE_KEY = 'userName'

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')
const apiBaseUrl = !configuredApiUrl
  ? '/api'
  : configuredApiUrl.endsWith('/api')
    ? configuredApiUrl
    : `${configuredApiUrl}/api`

/**
 * Client HTTP centralisé pour communiquer avec l'API backend VolunteerConnect.
 * Le token est injecté automatiquement quand une session existe.
 */
export const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Session expirée/invalide côté API : on purge le stockage local pour forcer une reconnexion propre.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      sessionStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
      sessionStorage.removeItem(AUTH_ROLE_STORAGE_KEY)
      sessionStorage.removeItem(AUTH_NAME_STORAGE_KEY)
    }
    return Promise.reject(error)
  },
)
