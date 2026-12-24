import type { InternalAxiosRequestConfig } from 'axios'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { api } from '@/services/api'
import { getMissionsError, getPublishedMissions } from '@/services/missions'

const missionPubliee = {
  id: 12,
  titre: 'Nettoyage de la plage',
  description: 'Collecte des déchets sur la plage de Mehdia.',
  categorieId: 1,
  dateDebut: '2027-01-15T09:00:00+01:00',
  dateFin: '2027-01-15T12:00:00+01:00',
  lieu: 'Plage de Mehdia, Kénitra',
  capacite: 20,
  dureeMinutes: 180,
  placesRestantes: 15,
  association: {
    id: 2,
    nom: 'Green Future',
    descriptionCourte: 'Association environnementale.',
  },
}

describe('service des missions', () => {
  const originalAdapter = api.defaults.adapter
  let captured: InternalAxiosRequestConfig | undefined

  beforeEach(() => {
    captured = undefined
  })

  afterEach(() => {
    api.defaults.adapter = originalAdapter
  })

  it('récupère le catalogue via GET /missions', async () => {
    api.defaults.adapter = async (config) => {
      captured = config
      return {
        data: [missionPubliee],
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      }
    }

    const missions = await getPublishedMissions()

    expect(captured?.url).toBe('/missions')
    expect(captured?.method).toBe('get')
    expect(missions).toEqual([missionPubliee])
  })

  it('renvoie une liste vide lorsque le catalogue est vide', async () => {
    api.defaults.adapter = async (config) => ({
      data: [],
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    })

    expect(await getPublishedMissions()).toEqual([])
  })

  it('rejette une réponse qui n’est pas un tableau', async () => {
    api.defaults.adapter = async (config) => ({
      data: { missions: [] },
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    })

    await expect(getPublishedMissions()).rejects.toThrow(/invalide/)
  })

  it('ignore les entrées incomplètes du catalogue', async () => {
    api.defaults.adapter = async (config) => ({
      data: [missionPubliee, null, { id: 99 }, 'invalide'],
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    })

    expect(await getPublishedMissions()).toEqual([missionPubliee])
  })

  it('extrait le détail des erreurs HTTP', () => {
    const error = new Error('Request failed')
    Object.assign(error, {
      isAxiosError: true,
      response: { data: { detail: 'Service indisponible' } },
    })

    expect(getMissionsError(error)).toBe('Service indisponible')
  })

  it('fournit un message par défaut pour les erreurs réseau et inconnues', () => {
    const erreurReseau = new Error('Network Error')
    Object.assign(erreurReseau, { isAxiosError: true })

    expect(getMissionsError(erreurReseau)).toBe('Impossible de charger les missions pour le moment.')
    expect(getMissionsError(new Error('Échec inattendu'))).toBe('Échec inattendu')
    expect(getMissionsError(undefined)).toBe('Impossible de charger les missions pour le moment.')
  })
})
