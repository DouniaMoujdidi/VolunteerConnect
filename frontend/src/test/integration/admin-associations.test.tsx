import { fireEvent, render, screen } from '@testing-library/react'
import type { AxiosResponse } from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { AssociationDossierPage } from '@/pages/admin/AssociationDossierPage'
import { api } from '@/services/api'
import type { AssociationAdmin } from '@/services/admin'

const association: AssociationAdmin = {
  id: 1,
  nom: 'Association Solidarité',
  description: 'Accompagnement des familles du quartier.',
  adresse: '10 rue de la Solidarité',
  ville: 'Rabat',
  telephone: '0537000000',
  siteWeb: 'https://solidarite.example',
  statutJuridique: 'Association à but non lucratif',
  numeroEnregistrement: 'RNA-123',
  domaineAction: 'Solidarité',
  logo: null,
  logoContentType: null,
  statut: 'EN_ATTENTE',
  responsableNom: 'Fatima Responsable',
  responsableEmail: 'fatima@example.com',
  responsableTelephone: '0600000000',
  responsableFonction: 'Présidente',
  dateInscription: '2026-12-10T10:00:00Z',
}

function renderAdminPage() {
  return render(
    <MemoryRouter initialEntries={['/admin']}>
      <Routes>
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/associations/:id" element={<AssociationDossierPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

function response<T>(data: T) {
  return { data } as AxiosResponse<T>
}

describe('validation des associations (admin)', () => {
  afterEach(() => vi.restoreAllMocks())

  it('affiche les détails d’inscription lorsque le nom est sélectionné', async () => {
    vi.spyOn(api, 'get').mockResolvedValue(response([association]))

    renderAdminPage()

    fireEvent.click(await screen.findByRole('link', { name: 'Voir dossier' }))

    expect(await screen.findByRole('heading', { name: 'Association Solidarité' })).toBeInTheDocument()
    expect(screen.getByText('Accompagnement des familles du quartier.')).toBeInTheDocument()
    expect(screen.getByText('Fatima Responsable')).toBeInTheDocument()
    expect(screen.getByText('fatima@example.com')).toBeInTheDocument()
    expect(screen.getByText('RNA-123')).toBeInTheDocument()
  })

  it('valide une association puis actualise la liste', async () => {
    const get = vi.spyOn(api, 'get')
      .mockResolvedValueOnce(response([association]))
      .mockResolvedValueOnce(response([]))
      .mockResolvedValueOnce(response([]))
      .mockResolvedValueOnce(response([]))
      .mockResolvedValueOnce(response([]))
      .mockResolvedValueOnce(response([]))
    const patch = vi.spyOn(api, 'patch').mockResolvedValue(response({ ...association, statut: 'VALIDEE' }))

    renderAdminPage()
    fireEvent.click(await screen.findByRole('button', { name: 'Valider' }))

    expect(await screen.findByText(/a été validée/)).toBeInTheDocument()
    expect(patch).toHaveBeenCalledWith('/admin/associations/1/validate')
    expect(get).toHaveBeenCalledTimes(6)
    expect(await screen.findByText(/Aucune association en attente/)).toBeInTheDocument()
  })

  it('refuse une association puis actualise la liste', async () => {
    const get = vi.spyOn(api, 'get')
      .mockResolvedValueOnce(response([association]))
      .mockResolvedValueOnce(response([]))
      .mockResolvedValueOnce(response([]))
      .mockResolvedValueOnce(response([]))
      .mockResolvedValueOnce(response([]))
      .mockResolvedValueOnce(response([]))
    const patch = vi.spyOn(api, 'patch').mockResolvedValue(response({ ...association, statut: 'REFUSEE' }))

    renderAdminPage()
    fireEvent.click(await screen.findByRole('button', { name: 'Refuser' }))

    fireEvent.change(screen.getByLabelText('Motif du refus'), { target: { value: 'Dossier incomplet' } })
    fireEvent.click(screen.getByRole('button', { name: 'Confirmer le refus' }))
    expect(await screen.findByText(/a été refusée/)).toBeInTheDocument()
    expect(patch).toHaveBeenCalledWith('/admin/associations/1/reject', { motif: 'Dossier incomplet' })
    expect(get).toHaveBeenCalledTimes(6)
    expect(await screen.findByText(/Aucune association en attente/)).toBeInTheDocument()
  })

  it('affiche l’état vide quand aucune demande ne correspond au statut', async () => {
    vi.spyOn(api, 'get').mockResolvedValue(response([]))

    renderAdminPage()

    expect(await screen.findByText(/Aucune association en attente/)).toBeInTheDocument()
  })

  it('filtre par ville et trie les demandes par date', async () => {
    const olderAssociation: AssociationAdmin = {
      ...association,
      id: 2,
      nom: 'Green Terre',
      ville: 'Lyon',
      dateInscription: '2026-12-11T10:00:00Z',
    }
    vi.spyOn(api, 'get').mockImplementation(async (_url, config) => response(
      (config?.params as { statut?: string } | undefined)?.statut === 'EN_ATTENTE'
        ? [association, olderAssociation]
        : [],
    ))

    renderAdminPage()

    const greenTerreButton = await screen.findByRole('link', { name: /Green Terre/ })
    expect(greenTerreButton).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Trier les associations par date/ }))
    let dataRows = screen.getAllByRole('row').filter((row) => row.querySelector('td'))
    expect(dataRows[0]).toHaveTextContent('Association Solidarité')

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Lyon' } })
    expect(screen.getByRole('link', { name: /Green Terre/ })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Association Solidarité/ })).not.toBeInTheDocument()
    dataRows = screen.getAllByRole('row').filter((row) => row.querySelector('td'))
    expect(dataRows).toHaveLength(1)
  })

  it('affiche une erreur et permet de relancer le chargement', async () => {
    vi.spyOn(api, 'get')
      .mockRejectedValueOnce({ isAxiosError: true, response: { data: { detail: 'Service indisponible.' } } })
      .mockResolvedValue(response([]))

    renderAdminPage()

    expect(await screen.findByRole('alert')).toHaveTextContent('Service indisponible.')
    expect(screen.queryByText(/Aucune association en attente/)).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Réessayer' }))
    expect(await screen.findByText(/Aucune association en attente/)).toBeInTheDocument()
  })
})
