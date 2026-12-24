import { fireEvent, render, screen, within } from '@testing-library/react'
import type { ReactNode } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MissionCard } from '@/components/missions/MissionCard'
import { MissionFilters } from '@/components/missions/MissionFilters'
import { MissionResultsToolbar } from '@/components/missions/MissionResultsToolbar'
import { PublicHeader } from '@/layouts/PublicHeader'
import { categoriesDisponibles, missionsPubliees } from '@/test/fixtures/missions'
import { FILTRES_VIDES } from '@/utils/missionCatalogue'

function avecRouteur(contenu: ReactNode) {
  return render(<MemoryRouter>{contenu}</MemoryRouter>)
}

describe('MissionCard', () => {
  it('affiche les informations de la mission et le lien vers sa fiche', () => {
    const mission = missionsPubliees[0]!
    avecRouteur(<MissionCard mission={mission} categorieNom="Environnement" />)

    const carte = screen.getByTestId('mission-card')
    expect(within(carte).getByRole('heading', { name: 'Nettoyage de la plage' })).toBeInTheDocument()
    expect(within(carte).getByText('Environnement')).toBeInTheDocument()
    expect(within(carte).getByText('Green Future')).toBeInTheDocument()
    expect(within(carte).getByText('Collecte des déchets sur la plage de Mehdia.')).toBeInTheDocument()
    expect(within(carte).getByText('15 places disponibles')).toBeInTheDocument()
    expect(within(carte).getByTestId('mission-lieu')).toHaveTextContent('Plage de Mehdia, Kénitra')
    expect(within(carte).getByTestId('mission-date')).toHaveTextContent('Ven. 15 janv. 2027')
    expect(within(carte).getByRole('link', { name: 'Voir détails' })).toHaveAttribute('href', '/missions/12')
  })

  it('utilise un libellé de catégorie par défaut et le singulier pour une place', () => {
    avecRouteur(<MissionCard mission={missionsPubliees[1]!} />)

    expect(screen.getByText('Catégorie 2')).toBeInTheDocument()
    expect(screen.getByText('1 place disponible')).toBeInTheDocument()
  })

  it('masque le compteur lorsque toutes les places sont prises', () => {
    avecRouteur(<MissionCard mission={{ ...missionsPubliees[0]!, placesRestantes: 0 }} />)

    expect(screen.queryByText(/place disponible/i)).not.toBeInTheDocument()
  })
})

describe('MissionFilters', () => {
  const props = {
    valeurs: FILTRES_VIDES,
    categories: categoriesDisponibles,
    lieux: ['Centre social de Rabat', 'Plage de Mehdia, Kénitra'],
    onChange: vi.fn(),
    onSubmit: vi.fn(),
    onReset: vi.fn(),
  }

  it('affiche les champs de recherche et de filtres', () => {
    render(<MissionFilters {...props} />)

    expect(screen.getByRole('searchbox', { name: /rechercher une mission/i })).toHaveValue('')
    expect(screen.getByRole('combobox', { name: /filtrer par cause/i })).toHaveTextContent('Toutes les causes')
    expect(screen.getByRole('combobox', { name: /filtrer par lieu/i })).toHaveTextContent('Tous les lieux')
    expect(screen.getByRole('option', { name: 'Environnement' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Plage de Mehdia, Kénitra' })).toBeInTheDocument()
  })

  it('notifie les changements, la soumission et la réinitialisation', () => {
    const onChange = vi.fn()
    const onSubmit = vi.fn()
    const onReset = vi.fn()
    render(<MissionFilters {...props} onChange={onChange} onSubmit={onSubmit} onReset={onReset} />)

    fireEvent.change(screen.getByRole('searchbox', { name: /rechercher une mission/i }), {
      target: { value: 'plage' },
    })
    expect(onChange).toHaveBeenCalledWith({ ...FILTRES_VIDES, motCle: 'plage' })

    fireEvent.change(screen.getByRole('combobox', { name: /filtrer par cause/i }), {
      target: { value: '2' },
    })
    expect(onChange).toHaveBeenCalledWith({ ...FILTRES_VIDES, causeId: '2' })

    fireEvent.change(screen.getByRole('combobox', { name: /filtrer par lieu/i }), {
      target: { value: 'Centre social de Rabat' },
    })
    expect(onChange).toHaveBeenCalledWith({ ...FILTRES_VIDES, lieu: 'Centre social de Rabat' })

    fireEvent.click(screen.getByRole('button', { name: 'Rechercher' }))
    expect(onSubmit).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: 'Réinitialiser' }))
    expect(onReset).toHaveBeenCalledTimes(1)
  })
})

describe('MissionResultsToolbar', () => {
  it('affiche le compte et permet de changer le tri', () => {
    const onTriChange = vi.fn()
    render(<MissionResultsToolbar count={2} tri="pertinence" onTriChange={onTriChange} />)

    expect(screen.getByText('2 missions trouvées')).toBeInTheDocument()
    fireEvent.change(screen.getByRole('combobox', { name: /trier les missions/i }), {
      target: { value: 'date' },
    })
    expect(onTriChange).toHaveBeenCalledWith('date')
  })
})

describe('PublicHeader', () => {
  afterEach(() => {
    sessionStorage.clear()
  })

  it('affiche la navigation publique et le bouton de connexion', () => {
    avecRouteur(<PublicHeader />)

    expect(screen.getByRole('link', { name: 'VolunteerConnect' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Missions' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Accueil' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Associations' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'À propos' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/login')
  })

  it('propose Mon espace lorsque la session est ouverte', () => {
    sessionStorage.setItem('accessToken', 'jwt-test')
    sessionStorage.setItem('userRole', 'BENEVOLE')

    avecRouteur(<PublicHeader activePath="/" />)

    expect(screen.getByRole('link', { name: 'Mon espace' })).toHaveAttribute('href', '/benevole')
    expect(screen.queryByRole('link', { name: 'Se connecter' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Accueil' })).toHaveAttribute('aria-current', 'page')
  })
})
