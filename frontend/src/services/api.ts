import axios from 'axios'

export const AUTH_TOKEN_STORAGE_KEY = 'accessToken'

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')
const apiBaseUrl = !configuredApiUrl
  ? '/api'
  : configuredApiUrl.endsWith('/api')
    ? configuredApiUrl
    : configuredApiUrl + '/api'

/**
 * Client HTTP centralisé pour communiquer
 * avec l'API backend VolunteerConnect.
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
