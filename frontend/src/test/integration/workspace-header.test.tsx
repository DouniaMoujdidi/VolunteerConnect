import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { VisiteurHeader } from '@/components/headers/VisiteurHeader'
import { BenevoleHeader } from '@/components/headers/BenevoleHeader'
import { AssociationHeader } from '@/components/headers/AssociationHeader'

type HeaderSpace = 'visiteur' | 'benevole' | 'association'
const headers = { visiteur: VisiteurHeader, benevole: BenevoleHeader, association: AssociationHeader }

describe('en-têtes des espaces', () => {
  const menus: [HeaderSpace, string[]][] = [
    ['visiteur', ['Accueil', 'Explorer les missions', 'Connexion', 'S’inscrire']],
    ['benevole', ['Accueil', 'Explorer les missions', 'Mes candidatures']],
    ['association', ['Accueil', 'Mes missions', 'Candidatures', '+ Créer une mission']],
  ]
  it.each(menus)('affiche les liens de %s', (space, labels) => {
    const Header = headers[space]
    render(<MemoryRouter><Header /></MemoryRouter>)
    for (const label of labels) expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
  })
  it('sélectionne les missions de l’association', () => {
    render(<MemoryRouter initialEntries={['/association/missions']}><AssociationHeader /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Mes missions' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Accueil' })).not.toHaveAttribute('aria-current')
    fireEvent.click(screen.getByRole('button', { name: /Menu du compte Association/ }))
    expect(screen.getByRole('button', { name: 'Déconnexion' })).toBeInTheDocument()
  })
})
