import { api } from '@/services/api'

export type AssociationStatus = 'EN_ATTENTE' | 'VALIDEE' | 'REFUSEE'

export type AssociationAdmin = {
  id: number
  nom: string
  description: string | null
  adresse: string | null
  ville: string | null
  telephone: string | null
  siteWeb: string | null
  statutJuridique: string | null
  numeroEnregistrement: string | null
  domaineAction: string | null
  logo: string | null
  logoContentType: string | null
  statut: AssociationStatus
  motifRefus?: string | null
  responsableNom: string
  responsableEmail: string
  responsableTelephone: string | null
  responsableFonction: string | null
  dateInscription: string
}

export async function getAssociations(statut: AssociationStatus) {
  const { data } = await api.get<AssociationAdmin[]>('/admin/associations', {
    params: { statut },
  })
  return data
}

export async function validateAssociation(id: number) {
  const { data } = await api.patch<AssociationAdmin>(
    `/admin/associations/${id}/validate`,
  )
  return data
}

export async function rejectAssociation(id: number, motif: string) {
  const { data } = await api.patch<AssociationAdmin>(
    `/admin/associations/${id}/reject`,
    { motif },
  )
  return data
}
