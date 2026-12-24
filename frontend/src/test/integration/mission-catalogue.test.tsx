import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MissionCataloguePage } from '@/pages/public/MissionCataloguePage'
import { getMissionsError, getPublishedMissions } from '@/services/missions'
import { getCategories } from '@/services/registration'
import { categoriesDisponibles, missionsPubliees } from '@/test/fixtures/missions'
import type { Mission } from '@/types/mission'

vi.mock('@/services/missions', () => ({
  getPublishedMissions: vi.fn(),
  getMissionsError: vi.fn((error: unknown) =>
    error instanceof Error ? error.message : 'Une erreur est survenue.',
  ),
}))

vi.mock('@/services/registration', () => ({
  getCategories: vi.fn(),
}))

function renderCatalogue() {
  return render(
    <MemoryRouter>
      <MissionCataloguePage />
    </MemoryRouter>,
  )
}

describe('catalogue des missions publiées', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getCategories).mockResolvedValue(categoriesDisponibles)
  })

  it('affiche chaque mission publiée avec titre, catégorie, date, lieu et lien vers sa fiche', async () => {
    vi.mocked(getPublishedMissions).mockResolvedValue(missionsPubliees)

    renderCatalogue()

    const cartes = await screen.findAllByTestId('mission-card')
    expect(cartes).toHaveLength(2)

    const [premiereCarte, secondeCarte] = cartes
    if (!premiereCarte || !secondeCarte) throw new Error('Deux cartes étaient attendues.')

    const premiere = within(premiereCarte)
    expect(premiere.getByRole('heading', { name: 'Nettoyage de la plage' })).toBeInTheDocument()
    expect(premiere.getByText('Environnement')).toBeInTheDocument()
    expect(premiere.getByTestId('mission-date')).toHaveTextContent('Ven. 15 janv. 2027')
    expect(premiere.getByTestId('mission-lieu')).toHaveTextContent('Plage de Mehdia, Kénitra')
    expect(premiere.getByRole('link', { name: /voir détails/i })).toHaveAttribute('href', '/missions/12')

    const seconde = within(secondeCarte)
    expect(seconde.getByRole('heading', { name: 'Soutien scolaire' })).toBeInTheDocument()
    expect(seconde.getByText('Éducation')).toBeInTheDocument()
    expect(seconde.getByTestId('mission-lieu')).toHaveTextContent('Centre social de Rabat')
    expect(seconde.getByRole('link', { name: /voir détails/i })).toHaveAttribute('href', '/missions/13')
    expect(screen.getByText('2 missions trouvées')).toBeInTheDocument()
  })

  it('filtre les missions par mot-clé, par cause et réinitialise les filtres', async () => {
    vi.mocked(getPublishedMissions).mockResolvedValue(missionsPubliees)

    renderCatalogue()

    expect(await screen.findAllByTestId('mission-card')).toHaveLength(2)

    fireEvent.change(screen.getByRole('searchbox', { name: /rechercher une mission/i }), {
      target: { value: 'plage' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Rechercher' }))

    expect(screen.getAllByTestId('mission-card')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Nettoyage de la plage' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Réinitialiser' }))
    fireEvent.change(screen.getByRole('combobox', { name: /filtrer par cause/i }), {
      target: { value: '2' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Rechercher' }))

    expect(screen.getAllByTestId('mission-card')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Soutien scolaire' })).toBeInTheDocument()
  })

  it('propose de réinitialiser lorsqu’aucun filtre ne correspond', async () => {
    vi.mocked(getPublishedMissions).mockResolvedValue(missionsPubliees)

    renderCatalogue()
    expect(await screen.findAllByTestId('mission-card')).toHaveLength(2)

    fireEvent.change(screen.getByRole('searchbox', { name: /rechercher une mission/i }), {
      target: { value: 'inexistant' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Rechercher' }))

    expect(screen.getByTestId('mission-no-results')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Voir toutes les missions' }))
    expect(screen.getAllByTestId('mission-card')).toHaveLength(2)
  })

  it('affiche un état vide lorsque aucune mission n’est publiée', async () => {
    vi.mocked(getPublishedMissions).mockResolvedValue([])

    renderCatalogue()

    expect(await screen.findByTestId('mission-empty')).toHaveTextContent(
      /aucune mission publiée/i,
    )
    expect(screen.queryAllByTestId('mission-card')).toHaveLength(0)
  })

  it('affiche un état de chargement puis les missions', async () => {
    let resoudre: (value: Mission[]) => void = () => {}
    vi.mocked(getPublishedMissions).mockImplementation(
      () => new Promise<Mission[]>((resolve) => { resoudre = resolve }),
    )

    renderCatalogue()

    expect(screen.getByTestId('mission-loading')).toBeInTheDocument()
    resoudre(missionsPubliees)
    expect(await screen.findAllByTestId('mission-card')).toHaveLength(2)
  })

  it('affiche une erreur lorsque le catalogue ne peut pas être chargé', async () => {
    vi.mocked(getPublishedMissions).mockRejectedValue(new Error('Service indisponible'))
    vi.mocked(getMissionsError).mockReturnValue('Service indisponible')

    renderCatalogue()

    expect(await screen.findByTestId('mission-error')).toHaveTextContent('Service indisponible')
    expect(screen.queryAllByTestId('mission-card')).toHaveLength(0)
  })
})
