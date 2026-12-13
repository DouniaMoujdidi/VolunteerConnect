import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { HomePage } from '@/pages/public/HomePage'

function setSession() {
  sessionStorage.setItem('accessToken', 'jwt-test')
  sessionStorage.setItem('userRole', 'BENEVOLE')
  sessionStorage.setItem('userName', 'Bénévole Test')
}

describe('déconnexion (intégration)', () => {
  afterEach(() => {
    sessionStorage.clear()
  })

  it('efface la session et propose de se reconnecter', () => {
    setSession()

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('link', { name: 'Mon espace, Bénévole Test' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }))

    expect(sessionStorage.getItem('accessToken')).toBeNull()
    expect(sessionStorage.getItem('userRole')).toBeNull()
    expect(screen.getByRole('link', { name: 'Se connecter' })).toBeInTheDocument()
  })
})
