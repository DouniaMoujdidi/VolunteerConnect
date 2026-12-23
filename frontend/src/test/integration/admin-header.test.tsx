import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { AdminHeader } from '@/components/headers/AdminHeader'

describe('navigation administrateur', () => {
  it('affiche les quatre rubriques et sélectionne les associations sur un dossier', () => {
    render(<MemoryRouter initialEntries={['/admin/associations/12']}><AdminHeader /></MemoryRouter>)
    expect(screen.getByRole('navigation', { name: 'Navigation administrateur' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Tableau de bord' })).toHaveAttribute('href', '/admin')
    expect(screen.getByRole('link', { name: 'Associations' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Utilisateurs' })).toHaveAttribute('href', '/admin/utilisateurs')
    expect(screen.getByRole('link', { name: 'Missions' })).toHaveAttribute('href', '/admin/missions')
  })

  it('sélectionne uniquement les missions sur leur page', () => {
    render(<MemoryRouter initialEntries={['/admin/missions']}><AdminHeader /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Missions' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Associations' })).not.toHaveAttribute('aria-current')
  })
})

describe('menu administrateur', () => {
  afterEach(() => sessionStorage.clear())

  it('affiche le nom du compte et ses actions', () => {
    sessionStorage.setItem('userName', 'Sara Amrani')
    render(<MemoryRouter><AdminHeader /></MemoryRouter>)
    fireEvent.click(screen.getByRole('button', { name: 'Admin' }))
    expect(screen.getByText('Sara Amrani')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mon profil' })).toHaveAttribute('href', '/admin/profil')
    expect(screen.getByRole('link', { name: 'Paramètres' })).toHaveAttribute('href', '/admin/parametres')
    expect(screen.getByRole('button', { name: 'Déconnexion' })).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByText('Sara Amrani')).not.toBeInTheDocument()
  })
})

describe('confirmation de déconnexion', () => {
  afterEach(() => sessionStorage.clear())

  it('conserve la session après annulation et la ferme après confirmation', () => {
    sessionStorage.setItem('userName', 'Sara Amrani')
    render(<MemoryRouter><AdminHeader /></MemoryRouter>)
    fireEvent.click(screen.getByRole('button', { name: 'Admin' }))
    fireEvent.click(screen.getByRole('button', { name: 'Déconnexion' }))
    expect(screen.getByRole('dialog', { name: 'Se déconnecter ?' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))
    expect(sessionStorage.getItem('userName')).toBe('Sara Amrani')
    fireEvent.click(screen.getByRole('button', { name: 'Admin' }))
    fireEvent.click(screen.getByRole('button', { name: 'Déconnexion' }))
    fireEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }))
    expect(sessionStorage.getItem('userName')).toBeNull()
  })
})
