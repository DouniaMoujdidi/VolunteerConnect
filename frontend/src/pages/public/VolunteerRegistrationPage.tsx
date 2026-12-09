import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { RegistrationLayout } from '@/layouts/RegistrationLayout'
import {
  getRegistrationError,
  registerVolunteer,
} from '@/services/registration'

export function VolunteerRegistrationPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    setError('')
    setSuccess('')
    const form = new FormData(event.currentTarget)
    const motDePasse = String(form.get('motDePasse') ?? '')
    const confirmationMotDePasse = String(form.get('confirmationMotDePasse') ?? '')
    if (motDePasse !== confirmationMotDePasse) {
      setError('La confirmation du mot de passe ne correspond pas.')
      return
    }

    setLoading(true)
    try {
      const response = await registerVolunteer({
        nom: String(form.get('nom') ?? '').trim(),
        email: String(form.get('email') ?? '').trim(),
        motDePasse,
        confirmationMotDePasse,
        conditionsAcceptees: form.get('conditionsAcceptees') === 'on',
      })
      setSuccess(response.message)
      formElement.reset()
    } catch (submitError) {
      setError(getRegistrationError(submitError))
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <RegistrationLayout title="Compte créé !" subtitle={success}>
        <div className="text-center">
          <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-emerald-100 text-3xl text-emerald-700">✓</span>
          <Link to="/" className="inline-flex rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">
            Retour à l’accueil
          </Link>
        </div>
      </RegistrationLayout>
    )
  }

  return (
    <RegistrationLayout
      title="Créer votre compte bénévole"
      subtitle="Remplissez les informations ci-dessous pour rejoindre notre communauté."
    >
      <form onSubmit={submit} className="space-y-5">
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
        <label className="block text-sm font-semibold">
          Nom complet <span className="text-red-600">*</span>
          <input name="nom" autoComplete="name" required maxLength={150} placeholder="Nom et prénom" className="form-input" />
        </label>
        <label className="block text-sm font-semibold">
          E-mail <span className="text-red-600">*</span>
          <input name="email" type="email" autoComplete="email" required maxLength={255} placeholder="Adresse e-mail" className="form-input" />
        </label>
        <label className="block text-sm font-semibold">
          Mot de passe <span className="text-red-600">*</span>
          <span className="relative mt-2 block">
            <input name="motDePasse" type={showPassword ? 'text' : 'password'} autoComplete="new-password" required minLength={8} pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" title="8 caractères minimum, avec au moins une lettre et un chiffre" placeholder="Créer un mot de passe" className="form-input pr-20" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-blue-700">
              <EyeIcon visible={showPassword} />
            </button>
          </span>
          <span className="mt-1 block text-xs font-normal text-slate-500">8 caractères minimum, avec au moins une lettre et un chiffre.</span>
        </label>
        <label className="block text-sm font-semibold">
          Confirmer le mot de passe <span className="text-red-600">*</span>
          <span className="relative mt-2 block">
            <input name="confirmationMotDePasse" type={showConfirmation ? 'text' : 'password'} autoComplete="new-password" required placeholder="Confirmer le mot de passe" className="form-input pr-20" />
            <button type="button" onClick={() => setShowConfirmation(!showConfirmation)} aria-label={showConfirmation ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'} className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-blue-700">
              <EyeIcon visible={showConfirmation} />
            </button>
          </span>
        </label>
        <label className="flex items-start gap-3 text-sm leading-5 text-slate-700">
          <input name="conditionsAcceptees" type="checkbox" required className="mt-1 size-4 accent-blue-600" />
          <span>J’accepte les <a href="/conditions" className="font-semibold underline">conditions d’utilisation</a> et la <a href="/confidentialite" className="font-semibold underline">politique de confidentialité</a>.</span>
        </label>
        <button disabled={loading} className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60">
          {loading ? 'Création en cours…' : 'S’inscrire'}
        </button>
        <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />Ou continuer avec<span className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <button type="button" disabled title="La connexion Google n’est pas encore configurée" aria-label="Google (connexion non disponible)" className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed">
            <GoogleIcon /> <span>Google</span>
          </button>
          <button type="button" disabled title="La connexion Facebook n’est pas encore configurée" aria-label="Facebook (connexion non disponible)" className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed">
            <FacebookIcon /> <span>Facebook</span>
          </button>
          <button type="button" disabled title="La connexion Apple n’est pas encore configurée" aria-label="Apple (connexion non disponible)" className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed">
            <AppleIcon /> <span>Apple</span>
          </button>
        </div>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Vous avez déjà un compte ? <Link to="/login" className="font-semibold text-blue-700 underline">Se connecter</Link>
      </p>
    </RegistrationLayout>
  )
}

function GoogleIcon() {
  return <svg aria-hidden="true" viewBox="0 0 48 48" className="size-5"><path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15Z"/><path fill="#FF3D00" d="M24 44c5.4 0 9.9-1.8 13.2-4.9l-6.7-5.1c-1.8 1.2-4 2-6.5 2-5 0-9.2-3.4-10.7-8H6.4v5.2A20 20 0 0 0 24 44Z"/><path fill="#4CAF50" d="M13.3 28a12 12 0 0 1 0-7.9v-5.2H6.4a20 20 0 0 0 0 18.3l6.9-5.2Z"/><path fill="#1976D2" d="M24 12.1c2.9 0 5.5 1 7.5 3l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 6.4 14.9l6.9 5.2c1.5-4.6 5.7-8 10.7-8Z"/></svg>
}

function FacebookIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="white" d="M13.6 20v-7.3h2.5l.4-2.9h-2.9V8c0-.8.2-1.4 1.5-1.4h1.5V4a19 19 0 0 0-2.2-.1c-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2v2.9h2.5V20h2.9Z"/></svg>
}

function AppleIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5"><path fill="currentColor" d="M16.4 12.8c0-2 1.7-3 1.8-3.1a4 4 0 0 0-3.2-1.7c-1.4-.2-2.7.8-3.4.8-.7 0-1.8-.8-3-.8a4.5 4.5 0 0 0-3.8 2.3c-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.7 2.2 1.1 0 1.5-.7 2.9-.7s1.8.7 3 .7 2-1.1 2.7-2.2a10 10 0 0 0 1.2-2.5 3.8 3.8 0 0 1-2-3.9ZM14.2 6.5A4 4 0 0 0 15.1 3a4.1 4.1 0 0 0-2.8 1.5 3.8 3.8 0 0 0-.9 3.3 3.4 3.4 0 0 0 2.8-1.3Z"/></svg>
}

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {!visible && <path d="m4 4 16 16" />}
    </svg>
  )
}




