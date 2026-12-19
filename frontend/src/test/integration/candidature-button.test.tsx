import { fireEvent, render, screen } from '@testing-library/react'
import { AxiosError, type AxiosResponse } from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CandidatureButton } from '@/components/CandidatureButton'
import { api } from '@/services/api'

function reponse409(detail: string) {
  const response = { status: 409, data: { detail } } as AxiosResponse
  return new AxiosError('conflict', 'ERR_BAD_REQUEST', undefined, undefined, response)
}

describe('bouton Postuler (intégration)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('demande une confirmation puis affiche EN_ATTENTE après envoi', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue({
      data: {
        id: 1,
        missionId: 7,
        benevoleId: 3,
        statut: 'EN_ATTENTE',
        dateCreation: '2026-12-19T10:00:00Z',
      },
    } as AxiosResponse)

    render(<CandidatureButton missionId={7} />)

    fireEvent.click(screen.getByRole('button', { name: 'Postuler' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(post).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Confirmer' }))

    expect(await screen.findByText('Demande en attente')).toBeInTheDocument()
    expect(post).toHaveBeenCalledWith('/benevoles/missions/7/candidatures')
  })

  it('n’envoie rien si on annule la confirmation', () => {
    const post = vi.spyOn(api, 'post')

    render(<CandidatureButton missionId={7} />)
    fireEvent.click(screen.getByRole('button', { name: 'Postuler' }))
    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))

    expect(post).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('affiche le message du backend en cas de doublon', async () => {
    vi.spyOn(api, 'post').mockRejectedValue(
      reponse409('Vous avez déjà envoyé une demande pour cette mission.'),
    )

    render(<CandidatureButton missionId={7} />)
    fireEvent.click(screen.getByRole('button', { name: 'Postuler' }))
    fireEvent.click(screen.getByRole('button', { name: 'Confirmer' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('déjà envoyé une demande')
  })

  it('affiche directement le statut si une candidature existe déjà', () => {
    render(<CandidatureButton missionId={7} statutInitial="EN_ATTENTE" />)

    expect(screen.queryByRole('button', { name: 'Postuler' })).not.toBeInTheDocument()
    expect(screen.getByText('Demande en attente')).toBeInTheDocument()
  })
})
