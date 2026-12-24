import type { Mission } from '@/types/mission'

export type MissionFilters = {
  motCle: string
  causeId: string
  lieu: string
}

export type MissionSort = 'pertinence' | 'date'

export const FILTRES_VIDES: MissionFilters = { motCle: '', causeId: '', lieu: '' }

export function formatMissionDate(dateDebut: string): string {
  const datePart = /^\d{4}-\d{2}-\d{2}/.test(dateDebut) ? dateDebut.slice(0, 10) : dateDebut
  const parsed = new Date(`${datePart}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return dateDebut

  const formatee = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed)

  return formatee.charAt(0).toUpperCase() + formatee.slice(1)
}

export function formatMissionCount(count: number): string {
  const pluriel = count > 1 ? 's' : ''
  return `${count} mission${pluriel} trouvée${pluriel}`
}

export function formatPlacesDisponibles(places: number): string {
  const pluriel = places > 1 ? 's' : ''
  return `${places} place${pluriel} disponible${pluriel}`
}

export function extraireLieux(missions: Mission[]): string[] {
  return Array.from(new Set(missions.map((mission) => mission.lieu))).sort((a, b) =>
    a.localeCompare(b, 'fr'),
  )
}

export function filtrerMissions(
  missions: Mission[],
  filtres: MissionFilters,
  tri: MissionSort = 'pertinence',
): Mission[] {
  const motCle = filtres.motCle.trim().toLowerCase()
  const resultat = missions.filter((mission) => {
    if (filtres.causeId && String(mission.categorieId) !== filtres.causeId) return false
    if (filtres.lieu && mission.lieu !== filtres.lieu) return false
    if (!motCle) return true

    return [
      mission.titre,
      mission.description,
      mission.lieu,
      mission.association?.nom ?? '',
    ].some((champ) => champ.toLowerCase().includes(motCle))
  })

  return tri === 'date'
    ? [...resultat].sort((a, b) => a.dateDebut.localeCompare(b.dateDebut))
    : resultat
}
