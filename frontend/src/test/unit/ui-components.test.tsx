import { fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Brand } from '@/components/ui/Brand'
import { ActionButton, ActionLink } from '@/components/ui/button'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { CalendarIcon, MapPinIcon } from '@/components/ui/icons'
import { StatusPanel } from '@/components/ui/StatusPanel'
import { DashboardLayout } from '@/layouts/DashboardLayout'

function avecRouteur(contenu: ReactNode) {
  return render(<MemoryRouter>{contenu}</MemoryRouter>)
}

describe('composants UI réutilisables', () => {
  it('affiche la marque avec un lien vers la racine par défaut', () => {
    avecRouteur(<Brand />)

    const lien = screen.getByRole('link', { name: 'VolunteerConnect' })
    expect(lien).toHaveAttribute('href', '/')
    expect(lien.querySelector('span')).toHaveTextContent('Volunteer')
  })

  it('permet de cibler une autre route et de personnaliser la classe', () => {
    avecRouteur(<Brand to="/missions" className="text-xl" />)

    expect(screen.getByRole('link', { name: 'VolunteerConnect' })).toHaveAttribute('href', '/missions')
    expect(screen.getByRole('link', { name: 'VolunteerConnect' })).toHaveClass('text-xl')
  })

  it('génère les classes des variantes et tailles de boutons', () => {
    expect(buttonClasses()).toContain('bg-[#1a7ad9]')
    expect(buttonClasses('primary')).toContain('px-4 py-2')
    expect(buttonClasses('secondary', 'md', 'w-full')).toContain('border border-[#daeaf3]')
    expect(buttonClasses('secondary', 'md', 'w-full')).toContain('px-6 py-3')
    expect(buttonClasses('secondary', 'md', 'w-full')).toContain('w-full')
  })

  it('rend un ActionButton cliquable avec ses attributs', () => {
    const onClick = vi.fn()
    render(<ActionButton onClick={onClick}>Valider</ActionButton>)

    const bouton = screen.getByRole('button', { name: 'Valider' })
    expect(bouton).toHaveAttribute('type', 'button')
    expect(bouton).toHaveClass('bg-[#1a7ad9]')
    fireEvent.click(bouton)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('rend un ActionLink avec la variante demandée', () => {
    avecRouteur(<ActionLink to="/connexion" variant="secondary">Se connecter</ActionLink>)

    const lien = screen.getByRole('link', { name: 'Se connecter' })
    expect(lien).toHaveAttribute('href', '/connexion')
    expect(lien).toHaveClass('border border-[#daeaf3]')
  })

  it('rend les icônes décoratives sans exposer de rôle', () => {
    const { container } = render(
      <>
        <MapPinIcon />
        <CalendarIcon className="size-6" />
      </>,
    )

    const icones = container.querySelectorAll('svg')
    expect(icones).toHaveLength(2)
    expect(icones[0]).toHaveAttribute('aria-hidden', 'true')
    expect(icones[1]).toHaveClass('size-6')
  })

  it('affiche un panneau d’état standard avec action', () => {
    const onClick = vi.fn()
    render(
      <StatusPanel
        testId="etat-vide"
        title="Aucune mission"
        description="Revenez bientôt"
        action={<ActionButton onClick={onClick}>Voir toutes les missions</ActionButton>}
      />,
    )

    const panneau = screen.getByTestId('etat-vide')
    expect(panneau).toHaveAttribute('role', 'status')
    expect(panneau).toHaveTextContent('Aucune mission')
    expect(panneau).toHaveTextContent('Revenez bientôt')
    fireEvent.click(screen.getByRole('button', { name: 'Voir toutes les missions' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('affiche un panneau d’erreur avec le rôle alert', () => {
    render(
      <StatusPanel testId="etat-erreur" tone="error" title="Indisponible" description="Service indisponible" />,
    )

    const panneau = screen.getByTestId('etat-erreur')
    expect(panneau).toHaveAttribute('role', 'alert')
    expect(panneau).toHaveClass('bg-red-50')
    expect(panneau).toHaveTextContent('Service indisponible')
  })
})

describe('DashboardLayout', () => {
  afterEach(() => {
    sessionStorage.clear()
  })

  it('réutilise la marque et le bouton de déconnexion', () => {
    sessionStorage.setItem('accessToken', 'jwt-test')
    sessionStorage.setItem('userRole', 'BENEVOLE')
    sessionStorage.setItem('userName', 'Amina')

    avecRouteur(
      <DashboardLayout title="Espace bénévole" subtitle="Bienvenue">
        <p>Contenu</p>
      </DashboardLayout>,
    )

    expect(screen.getByRole('link', { name: 'VolunteerConnect' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('heading', { name: 'Espace bénévole' })).toBeInTheDocument()
    expect(screen.getByText(/Bonjour,/)).toHaveTextContent('Amina')

    fireEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }))
    expect(sessionStorage.getItem('accessToken')).toBeNull()
  })
})
