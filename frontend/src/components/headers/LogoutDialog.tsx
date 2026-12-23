import { forwardRef, useId } from 'react'

type Props = {
  onCancel: () => void
  onConfirm: () => void
}

export const LogoutDialog = forwardRef<HTMLDialogElement, Props>(function LogoutDialog(
  { onCancel, onConfirm }, ref,
) {
  const titleId = useId()
  const descriptionId = useId()

  return (
    <dialog ref={ref} aria-labelledby={titleId} aria-describedby={descriptionId}
      onCancel={(event) => { event.preventDefault(); onCancel() }}
      className="m-auto w-[min(92vw,26rem)] max-w-none rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-900/45">
      <div className="relative px-6 pb-6 pt-7 text-center">
        <button type="button" onClick={onCancel} aria-label="Fermer"
          className="absolute right-3 top-3 grid size-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
            <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-red-100 text-red-600">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" className="size-8">
            <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l5 4-5 4M9 12h11" />
          </svg>
        </div>
        <h2 id={titleId} className="mt-4 text-xl font-bold">Se déconnecter ?</h2>
        <p id={descriptionId} className="mt-2 text-sm leading-5 text-slate-600">
          Êtes-vous sûr de vouloir vous déconnecter de votre compte ?
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" autoFocus onClick={onCancel}
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Annuler
          </button>
          <button type="button" onClick={onConfirm}
            className="min-h-10 rounded-lg bg-indigo-600 px-2 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            Se déconnecter
          </button>
        </div>
      </div>
    </dialog>
  )
})
