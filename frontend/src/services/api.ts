import axios from 'axios'
/**
 * Client HTTP centralisé pour communiquer
 * avec l'API backend VolunteerConnect.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})
