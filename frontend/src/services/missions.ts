import axios from 'axios'
import { api } from '@/services/api'
import type { Mission } from '@/types/mission'

function normalizeMissions(response: unknown): Mission[] {
  if (!Array.isArray(response)) {
    throw new Error('Le serveur a renvoyé un catalogue de missions invalide.')
  }

  return response.filter(
    (item): item is Mission =>
      item !== null &&
      typeof item === 'object' &&
      typeof (item as Mission).id === 'number' &&
      typeof (item as Mission).titre === 'string' &&
      typeof (item as Mission).categorieId === 'number' &&
      typeof (item as Mission).dateDebut === 'string' &&
      typeof (item as Mission).lieu === 'string',
  )
}

export async function getPublishedMissions(): Promise<Mission[]> {
  const { data } = await api.get<unknown>('/missions')
  return normalizeMissions(data)
}

export function getMissionsError(error: unknown): string {
  if (axios.isAxiosError<{ detail?: string }>(error)) {
    return error.response?.data?.detail ?? 'Impossible de charger les missions pour le moment.'
  }
  if (error instanceof Error) return error.message
  return 'Impossible de charger les missions pour le moment.'
}
