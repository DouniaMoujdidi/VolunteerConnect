import axios from 'axios'
import { api } from '@/services/api'

export type StatutCandidature = 'EN_ATTENTE' | 'ACCEPTEE' | 'REFUSEE' | 'ANNULEE'

/** Contrat : POST /api/benevoles/missions/{missionId}/candidatures -> 201 */
export type Candidature = {
  id: number
  missionId: number
  benevoleId: number
  statut: StatutCandidature
  dateCreation: string
}

export async function envoyerCandidature(missionId: number) {
  const { data } = await api.post<Candidature>(`/benevoles/missions/${missionId}/candidatures`)
  return data
}

export function getCandidatureError(error: unknown) {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Impossible de contacter le serveur. Réessayez.'
    }
    switch (error.response.status) {
      case 401:
      case 403:
        return 'Vous devez être connecté en tant que bénévole pour postuler.'
      case 404:
        return 'Mission introuvable.'
      case 409:
      case 400:
        // le backend renvoie un ProblemDetail avec un message métier dans "detail"
        return (
          (error.response.data as { detail?: string } | undefined)?.detail ??
          'Votre demande ne peut pas être envoyée.'
        )
    }
  }
  return 'Une erreur est survenue. Réessayez.'
}
