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
      subtitle="Connectez-vous à votre compte VolunteerConnect."
    >
      <form onSubmit={submit} className="space-y-5">
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
        <label className="block text-sm font-semibold">
          E-mail <span className="text-red-600">*</span>
          <input required type="email" autoComplete="email" name="email" placeholder="Adresse e-mail" className="form-input" />
        </label>
        <label className="block text-sm font-semibold">
          Mot de passe <span className="text-red-600">*</span>
          <span className="relative mt-2 block">
            <input required type={showPassword ? 'text' : 'password'} autoComplete="current-password" name="password" placeholder="Mot de passe" className="form-input pr-20" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-blue-700">
              <EyeIcon visible={showPassword} />
            </button>
          </span>
        </label>
        <button disabled={loading} className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60">
          {loading ? 'Connexion…' : 'Se connecter'}
        </button>
        <p className="text-center text-sm text-slate-600">
          Pas encore de compte ? <Link to="/register" className="font-semibold text-blue-700 underline">Créer un compte</Link>
        </p>
      </form>
    </RegistrationLayout>
  )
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
