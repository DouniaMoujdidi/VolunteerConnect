import axios from 'axios'
import { api } from '@/services/api'

export type CategoryOption = {
  id: number
  nom: string
}

export type VolunteerRegistrationPayload = {
  nom: string
  email: string
  motDePasse: string
  confirmationMotDePasse: string
  conditionsAcceptees: boolean
}

export type AssociationRegistrationPayload = {
  nomAssociation: string
  description: string
  domaineActionId: number
  siteWeb: string
  adresse: string
  ville: string
  telephoneAssociation: string
  statutJuridique: string
  numeroEnregistrement: string
  nomResponsable: string
  emailResponsable: string
  telephoneResponsable: string
  fonctionResponsable: string
  motDePasse: string
  confirmationMotDePasse: string
  conditionsAcceptees: boolean
}

export type RegistrationResponse = {
  message: string
  statut: string | null
}

function normalizeCategories(response: unknown): CategoryOption[] {
  let value = response

  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const wrapper = value as {
      categories?: unknown
      content?: unknown
      data?: unknown
    }
    value = wrapper.categories ?? wrapper.content ?? wrapper.data
  }

  if (!Array.isArray(value)) {
    throw new Error('Le serveur a renvoyé une liste de domaines invalide.')
  }

  return value.filter(
    (item): item is CategoryOption =>
      item !== null
      && typeof item === 'object'
      && typeof (item as CategoryOption).id === 'number'
      && typeof (item as CategoryOption).nom === 'string',
  )
}

export async function getCategories() {
  const { data } = await api.get<unknown>('/auth/categories')
  return normalizeCategories(data)
}

export async function registerVolunteer(payload: VolunteerRegistrationPayload) {
  const { data } = await api.post<RegistrationResponse>(
    '/auth/register/volunteer',
    payload,
  )
  return data
}

export async function registerAssociation(
  payload: AssociationRegistrationPayload,
  logo: File | null,
) {
  const formData = new FormData()
  formData.append(
    'request',
    new Blob([JSON.stringify(payload)], { type: 'application/json' }),
  )
  if (logo) formData.append('logo', logo)

  const { data } = await api.post<RegistrationResponse>(
    '/auth/register/association',
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } },
  )
  return data
}

export function getRegistrationError(error: unknown) {
  if (axios.isAxiosError<{ detail?: string }>(error)) {
    return error.response?.data?.detail ?? 'Une erreur est survenue. Réessayez.'
  }
  if (error instanceof Error) return error.message
  return 'Une erreur est survenue. Réessayez.'
}
