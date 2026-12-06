import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '@/App'

describe('App', () => {
  it("affiche la page d'accueil", async () => {
    render(<App />)

    expect(await screen.findByTestId('app-root')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /mettons en relation/i,
    )
  })
})
