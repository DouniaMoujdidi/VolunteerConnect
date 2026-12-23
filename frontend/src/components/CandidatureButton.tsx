import { useState } from 'react'
import {
  envoyerCandidature,
  getCandidatureError,
  type StatutCandidature,
} from '@/services/candidatures'

type CandidatureButtonProps = {
  missionId: number
  /** Statut d'une candidature déjà existante pour cette mission (sinon undefined). */
  statutInitial?: StatutCandidature
}

const LIBELLE_STATUT: Record<StatutCandidature, string> = {
  EN_ATTENTE: 'Demande en attente',
  ACCEPTEE: 'Demande acceptée',
  REFUSEE: 'Demande refusée',
  ANNULEE: 'Demande annulée',
}

/** Bouton « Postuler » + modale de confirmation, à placer sur la fiche mission. */
export function CandidatureButton({ missionId, statutInitial }: CandidatureButtonProps) {
  const [statut, setStatut] = useState<StatutCandidature | undefined>(statutInitial)
  const [confirmationOuverte, setConfirmationOuverte] = useState(false)
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)

  async function confirmer() {
    setEnvoiEnCours(true)
    setErreur(null)
    try {
      const candidature = await envoyerCandidature(missionId)
      setStatut(candidature.statut)
      setConfirmationOuverte(false)
    } catch (error) {
      setErreur(getCandidatureError(error))
      setConfirmationOuverte(false)
    } finally {
      setEnvoiEnCours(false)
    }
  }

  if (statut) {
    return (
      <p className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
        {LIBELLE_STATUT[statut]}
      </p>
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setConfirmationOuverte(true)}
        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-700"
      >
        Postuler
      </button>

      {erreur && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {erreur}
        </p>
      )}

      {confirmationOuverte && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="candidature-titre"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h2 id="candidature-titre" className="text-base font-semibold text-slate-900">
              Confirmer l’envoi de votre candidature ?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              L’association examinera votre demande. Elle ne réserve pas de place tant
              qu’elle n’est pas acceptée.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmationOuverte(false)}
                disabled={envoiEnCours}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={confirmer}
                disabled={envoiEnCours}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {envoiEnCours ? 'Envoi…' : 'Confirmer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
