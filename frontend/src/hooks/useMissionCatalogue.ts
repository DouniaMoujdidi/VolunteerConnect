import { useEffect, useState } from 'react'
import { getMissionsError, getPublishedMissions } from '@/services/missions'
import { getCategories, type CategoryOption } from '@/services/registration'
import type { Mission } from '@/types/mission'

export function useMissionCatalogue() {
  const [missions, setMissions] = useState<Mission[] | null>(null)
  const [categories, setCategories] = useState<CategoryOption[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let actif = true

    Promise.all([
      getPublishedMissions(),
      getCategories().catch(() => [] as CategoryOption[]),
    ])
      .then(([listeMissions, listeCategories]) => {
        if (!actif) return
        setMissions(listeMissions)
        setCategories(listeCategories)
      })
      .catch((erreur: unknown) => {
        if (!actif) return
        setError(getMissionsError(erreur))
      })

    return () => {
      actif = false
    }
  }, [])

  return { missions, categories, error }
}
