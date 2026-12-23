import { useEffect, useRef, useState, type FormEvent } from 'react'

type Props = {
  name: string
  processing: boolean
  onCancel: () => void
  onConfirm: (reason: string) => void
}

export function AssociationRejectionDialog({ name, processing, onCancel, onConfirm }: Props) {
  const [reason, setReason] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => { element?.close() }
  }, [])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!processing && reason.trim()) onConfirm(reason.trim())
  }

  return (
    <dialog ref={dialog} onCancel={(event) => { event.preventDefault(); if (!processing) onCancel() }}
      aria-labelledby="rejection-title" className="m-auto w-[min(92vw,30rem)] rounded-2xl bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-900/40">
      <form onSubmit={submit}>
        <h2 id="rejection-title" className="text-xl font-bold">Refuser la demande</h2>
        <p className="mt-2 text-sm text-slate-600">Le motif sera envoyé à l’association « {name} » par e-mail.</p>
        <label className="mt-4 block text-sm font-semibold" htmlFor="rejection-reason">Motif du refus</label>
        <textarea id="rejection-reason" autoFocus required maxLength={1000} rows={5}
          value={reason} onChange={(event) => setReason(event.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 p-3" />
        <div className="mt-4 flex justify-end gap-3">
          <button type="button" disabled={processing} onClick={onCancel} className="rounded-xl border px-4 py-2">Annuler</button>
          <button type="submit" disabled={processing || !reason.trim()} className="rounded-xl bg-rose-700 px-4 py-2 font-semibold text-white disabled:opacity-50">
            {processing ? 'En cours…' : 'Confirmer le refus'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
