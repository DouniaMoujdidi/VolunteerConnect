import { isAxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { api } from '@/services/api'

type Mission = { id: string; titre: string }
type Statut = 'EN_ATTENTE' | 'ACCEPTEE' | 'REFUSEE' | 'ANNULEE'
type Filtre = '' | 'ACCEPTEE'
type Candidature = {
  id: string
  missionId: string
  statut: Statut
  benevole: { id: string; nom: string; email: string }
}
type Etat<T> =
  | { type: 'chargement' }
  | { type: 'erreur'; message: string }
  | { type: 'succes'; donnees: T }

const libelles: Record<Statut, string> = {
  EN_ATTENTE: 'En attente',
  ACCEPTEE: 'Acceptée',
  REFUSEE: 'Refusée',
  ANNULEE: 'Annulée',
}

function messageErreur(error: unknown) {
  const statut = isAxiosError(error) ? error.response?.status : undefined
  switch (statut) {
    case 401:
      return 'Votre session a expiré. Reconnectez-vous.'
    case 403:
      return 'Vous n’avez pas accès à ces candidatures.'
    case 404:
      return 'Cette mission est introuvable.'
    default:
      return 'Le chargement a échoué. Réessayez.'
  }
}

function useListe<T>(chemin: string, statut?: Filtre) {
  const [etat, setEtat] = useState<Etat<T[]>>({ type: 'chargement' })
  const [tentative, setTentative] = useState(0)

  useEffect(() => {
    const requete = new AbortController()
    api.get<T[]>(chemin, {
      signal: requete.signal,
      params: statut ? { statut } : undefined,
    }).then(({ data }) => {
      if (!requete.signal.aborted) setEtat({ type: 'succes', donnees: data })
    }).catch((error: unknown) => {
      if (!requete.signal.aborted) setEtat({ type: 'erreur', message: messageErreur(error) })
    })
    return () => requete.abort()
  }, [chemin, statut, tentative])

  function reessayer() {
    setEtat({ type: 'chargement' })
    setTentative((precedente) => precedente + 1)
  }

  return { etat, reessayer }
}

function Erreur({ message, reessayer }: { message: string; reessayer: () => void }) {
  return (
    <div className="space-y-2">
      <p role="alert" className="text-red-700">{message}</p>
      <button type="button" onClick={reessayer} className="font-semibold text-blue-700 underline">
        Réessayer
      </button>
    </div>
  )
}

function TableauCandidatures({ missionId, filtre }: { missionId: string; filtre: Filtre }) {
  const { etat, reessayer } = useListe<Candidature>(
    '/missions/' + encodeURIComponent(missionId) + '/candidatures',
    filtre,
  )

  if (etat.type === 'chargement') return <p role="status">Chargement des candidatures…</p>
  if (etat.type === 'erreur') return <Erreur message={etat.message} reessayer={reessayer} />
  if (etat.donnees.length === 0) {
    return <p role="status">{filtre ? 'Aucune candidature acceptée.' : 'Aucune candidature pour cette mission.'}</p>
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Candidatures de la mission sélectionnée</caption>
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="px-4 py-3">Bénévole</th>
            <th scope="col" className="px-4 py-3">E-mail</th>
            <th scope="col" className="px-4 py-3">Statut</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {etat.donnees.map(({ id, benevole, statut }) => (
            <tr key={id}>
              <td className="px-4 py-3 font-medium">{benevole.nom}</td>
              <td className="px-4 py-3">{benevole.email}</td>
              <td className="px-4 py-3">{libelles[statut]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function CandidaturesParMission({ missions }: { missions: Mission[] }) {
  const [selection, setMissionId] = useState<string>()
  const missionId = selection ?? missions[0]?.id
  const [filtre, setFiltre] = useState<Filtre>('')
  const champ = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm'

  if (!missionId) return <p role="status">Votre association n’a aucune mission.</p>

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Mission
          <select className={champ} value={missionId} onChange={(event) => setMissionId(event.target.value)}>
            {missions.map(({ id, titre }) => <option key={id} value={id}>{titre}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Statut
          <select className={champ} value={filtre} onChange={(event) => setFiltre(event.target.value === 'ACCEPTEE' ? 'ACCEPTEE' : '')}>
            <option value="">Toutes</option>
            <option value="ACCEPTEE">Acceptées</option>
          </select>
        </label>
      </div>
      <TableauCandidatures key={missionId + ':' + filtre} missionId={missionId} filtre={filtre} />
    </div>
  )
}

export function MissionCandidaturesPage() {
  const { etat, reessayer } = useListe<Mission>('/associations/me/missions')

  return (
    <DashboardLayout title="Candidatures par mission" subtitle="Consultez les demandes de bénévolat reçues par votre association.">
      <Link to="/association" className="mb-5 inline-block text-sm font-semibold text-blue-700 underline">
        Retour à l’espace association
      </Link>
      {etat.type === 'chargement' && <p role="status">Chargement des missions…</p>}
      {etat.type === 'erreur' && <Erreur message={etat.message} reessayer={reessayer} />}
      {etat.type === 'succes' && <CandidaturesParMission missions={etat.donnees} />}
    </DashboardLayout>
  )
}
