import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { RegistrationLayout } from '@/layouts/RegistrationLayout'
import {
  getLoginError,
  homePathForRole,
  isAuthenticated,
  login,
  roleHomePath,
} from '@/services/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  if (isAuthenticated()) {
    return <Navigate to={roleHomePath()} replace />
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setError('')
    setLoading(true)
    try {
      const session = await login({
        email: String(form.get('email') ?? '').trim(),
        password: String(form.get('password') ?? ''),
      })
      navigate(homePathForRole(session.role), { replace: true })
    } catch (loginError) {
      setError(getLoginError(loginError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <RegistrationLayout
      title="Se connecter"
      subtitle="Content de vous revoir ! Connectez-vous pour retrouver votre espace VolunteerConnect."
    >
      <div className="mb-6 flex items-center gap-3 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 px-4 py-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-200">
          <ShieldCheckIcon />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">Connexion sécurisée</p>
          <p className="text-xs leading-5 text-slate-500">Vos informations restent protégées et confidentielles.</p>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-5" aria-busy={loading}>
        {error && (
          <p role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <AlertIcon />
            <span>{error}</span>
          </p>
        )}
        <label className="block text-sm font-semibold">
          E-mail <span className="text-red-600">*</span>
          <input required type="email" autoComplete="email" name="email" placeholder="Adresse e-mail" className="form-input" />
        </label>
        <label className="block text-sm font-semibold">
          Mot de passe <span className="text-red-600">*</span>
          <span className="relative mt-2 block">
            <input required type={showPassword ? 'text' : 'password'} autoComplete="current-password" name="password" placeholder="Mot de passe" className="form-input pr-20" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} className="absolute inset-y-0 right-3 flex items-center text-slate-500 transition hover:text-blue-700">
              <EyeIcon visible={showPassword} />
            </button>
          </span>
        </label>
        <button
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 disabled:cursor-wait disabled:opacity-60"
        >
          {loading && <Spinner />}
          {loading ? 'Connexion…' : 'Se connecter'}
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
        Pas encore de compte ? <Link to="/register" className="font-semibold text-blue-700 underline">Créer un compte</Link>
      </p>
    </RegistrationLayout>
  )
}

function ShieldCheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <path d="M12 3 5 6v6c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function AlertIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-5 shrink-0">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" />
      <path d="M12 16h.01" />
    </svg>
  )
}

function Spinner() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 animate-spin" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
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
