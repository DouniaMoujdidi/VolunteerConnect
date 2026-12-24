import { describe, expect, it } from 'vitest'
import {
  FILTRES_VIDES,
  extraireLieux,
  filtrerMissions,
  formatMissionCount,
  formatMissionDate,
  formatPlacesDisponibles,
} from '@/utils/missionCatalogue'
import { missionsPubliees } from '@/test/fixtures/missions'

describe('utilitaires du catalogue', () => {
  it('formate une date en français court avec le jour de la semaine', () => {
    expect(formatMissionDate('2027-01-15T09:00:00+01:00')).toBe('Ven. 15 janv. 2027')
    expect(formatMissionDate('2027-02-03T14:30:00+01:00')).toBe('Mer. 3 févr. 2027')
  })

  it('conserve la partie date si la date est invalide', () => {
    expect(formatMissionDate('date-invalide')).toBe('date-invalide')
  })

  it('accorde les libellés de comptage au singulier et au pluriel', () => {
    expect(formatMissionCount(0)).toBe('0 mission trouvée')
    expect(formatMissionCount(1)).toBe('1 mission trouvée')
    expect(formatMissionCount(2)).toBe('2 missions trouvées')
    expect(formatPlacesDisponibles(0)).toBe('0 place disponible')
    expect(formatPlacesDisponibles(1)).toBe('1 place disponible')
    expect(formatPlacesDisponibles(15)).toBe('15 places disponibles')
  })

  it('extrait les lieux uniques triés', () => {
    expect(extraireLieux([...missionsPubliees, missionsPubliees[0]!])).toEqual([
      'Centre social de Rabat',
      'Plage de Mehdia, Kénitra',
    ])
  })

  it('filtre par mot-clé sur titre, description, lieu et association', () => {
    expect(filtrerMissions(missionsPubliees, { ...FILTRES_VIDES, motCle: '  PLAGE  ' })).toHaveLength(1)
    expect(filtrerMissions(missionsPubliees, { ...FILTRES_VIDES, motCle: 'déchets' })).toHaveLength(1)
    expect(filtrerMissions(missionsPubliees, { ...FILTRES_VIDES, motCle: 'Rabat' })).toHaveLength(1)
    expect(filtrerMissions(missionsPubliees, { ...FILTRES_VIDES, motCle: 'Green Future' })).toHaveLength(1)
    expect(filtrerMissions(missionsPubliees, { ...FILTRES_VIDES, motCle: 'inexistant' })).toEqual([])
    const sansAssociation = [{ ...missionsPubliees[0]!, association: undefined as never }]
    expect(filtrerMissions(sansAssociation, { ...FILTRES_VIDES, motCle: 'plage' })).toEqual(sansAssociation)
  })

  it('filtre par cause et par lieu', () => {
    expect(filtrerMissions(missionsPubliees, { ...FILTRES_VIDES, causeId: '2' })).toEqual([
      missionsPubliees[1],
    ])
    expect(
      filtrerMissions(missionsPubliees, {
        ...FILTRES_VIDES,
        causeId: '1',
        lieu: 'Centre social de Rabat',
      }),
    ).toEqual([])
  })

  it('conserve l’ordre d’origine par pertinence et trie par date si demandé', () => {
    const inverse = [missionsPubliees[1]!, missionsPubliees[0]!]

    expect(filtrerMissions(inverse, FILTRES_VIDES, 'pertinence')).toEqual(inverse)
    expect(filtrerMissions(inverse, FILTRES_VIDES, 'date')).toEqual(missionsPubliees)
  })
})
