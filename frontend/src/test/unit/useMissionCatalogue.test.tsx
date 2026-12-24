import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useMissionCatalogue } from '@/hooks/useMissionCatalogue'
import { getMissionsError, getPublishedMissions } from '@/services/missions'
import { getCategories } from '@/services/registration'
import { categoriesDisponibles, missionsPubliees } from '@/test/fixtures/missions'

vi.mock('@/services/missions', () => ({
  getPublishedMissions: vi.fn(),
  getMissionsError: vi.fn((error: unknown) =>
    error instanceof Error ? error.message : 'Une erreur est survenue.',
  ),
}))

vi.mock('@/services/registration', () => ({
  getCategories: vi.fn(),
}))

describe('useMissionCatalogue', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('charge les missions et les catégories', async () => {
    vi.mocked(getPublishedMissions).mockResolvedValue(missionsPubliees)
    vi.mocked(getCategories).mockResolvedValue(categoriesDisponibles)

    const { result } = renderHook(() => useMissionCatalogue())

    expect(result.current.missions).toBeNull()
    expect(result.current.error).toBeNull()

    await waitFor(() => {
      expect(result.current.missions).toEqual(missionsPubliees)
    })
    expect(result.current.categories).toEqual(categoriesDisponibles)
    expect(result.current.error).toBeNull()
  })

  it('ignore une erreur sur les catégories', async () => {
    vi.mocked(getPublishedMissions).mockResolvedValue(missionsPubliees)
    vi.mocked(getCategories).mockRejectedValue(new Error('Catégories indisponibles'))

    const { result } = renderHook(() => useMissionCatalogue())

    await waitFor(() => {
      expect(result.current.missions).toEqual(missionsPubliees)
    })
    expect(result.current.categories).toEqual([])
    expect(result.current.error).toBeNull()
  })

  it('expose le message d’erreur si le catalogue échoue', async () => {
    const erreur = new Error('Service indisponible')
    vi.mocked(getPublishedMissions).mockRejectedValue(erreur)
    vi.mocked(getCategories).mockResolvedValue(categoriesDisponibles)
    vi.mocked(getMissionsError).mockReturnValue('Service indisponible')

    const { result } = renderHook(() => useMissionCatalogue())

    await waitFor(() => {
      expect(result.current.error).toBe('Service indisponible')
    })
    expect(result.current.missions).toBeNull()
  })

  it('ne met pas à jour l’état après démontage', async () => {
    let resoudre: (value: typeof missionsPubliees) => void = () => {}
    vi.mocked(getPublishedMissions).mockImplementation(
      () => new Promise((resolve) => { resoudre = resolve }),
    )
    vi.mocked(getCategories).mockResolvedValue(categoriesDisponibles)

    const { result, unmount } = renderHook(() => useMissionCatalogue())
    unmount()
    resoudre(missionsPubliees)

    await Promise.resolve()
    expect(result.current.missions).toBeNull()
  })

  it('ignore une erreur survenue après démontage', async () => {
    let rejeter: (erreur: Error) => void = () => {}
    vi.mocked(getPublishedMissions).mockImplementation(
      () => new Promise((_resolve, reject) => { rejeter = reject }),
    )
    vi.mocked(getCategories).mockResolvedValue(categoriesDisponibles)

    const { result, unmount } = renderHook(() => useMissionCatalogue())
    unmount()
    rejeter(new Error('Service indisponible'))

    await Promise.resolve()
    expect(result.current.error).toBeNull()
  })
})
