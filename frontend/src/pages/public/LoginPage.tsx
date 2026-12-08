import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { RegistrationLayout } from '@/layouts/RegistrationLayout'
import { api } from '@/services/api'
import { getRegistrationError } from '@/services/registration'

type LoginResponse = {
  accessToken: string
  tokenType: string
  expiresIn: number
}

export function LoginPage() {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setError('')
    setLoading(true)
    try {
      const { data } = await api.post<LoginResponse>('/auth/login', {
        email: String(form.get('email') ?? '').trim(),
        password: String(form.get('password') ?? ''),
      })
      sessionStorage.setItem('accessToken', data.accessToken)
      setSuccess(true)
    } catch (loginError) {
      setError(getRegistrationError(loginError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <RegistrationLayout
      title={success ? 'Connexion réussie' : 'Se connecter'}
      subtitle={success ? 'Votre session est ouverte.' : 'Connectez-vous à votre compte VolunteerConnect.'}
    >
      {success ? (
        <div className="text-center">
          <p className="mb-6 text-sm text-slate-600">Vous pouvez maintenant accéder à votre espace.</p>
          <Link to="/" className="inline-flex rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">Retour à l’accueil</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
          <label className="block text-sm font-semibold">E-mail
            <input required type="email" autoComplete="email" name="email" className="form-input" placeholder="Adresse e-mail" />
          </label>
          <label className="block text-sm font-semibold">Mot de passe
            <input required type="password" autoComplete="current-password" name="password" className="form-input" placeholder="Mot de passe" />
          </label>
          <button disabled={loading} className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white hover:bg-blue-700 disabled:opacity-60">
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
          <p className="text-center text-sm text-slate-600">
            Pas encore de compte ? <Link to="/register" className="font-semibold text-blue-700 underline">Créer un compte</Link>
          </p>
        </form>
      )}
    </RegistrationLayout>
  )
}

