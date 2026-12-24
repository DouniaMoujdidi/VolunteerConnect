import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  getRole,
  getUserName,
  homePathForRole,
  isAuthenticated,
  logout,
} from '@/services/auth'

const spaces = [
  {
    name: 'Bénévole',
    description: 'Trouvez des missions qui vous correspondent et suivez vos candidatures.',
  },
  {
    name: 'Association',
    description: 'Publiez vos missions et gérez les bénévoles qui postulent.',
  },
  {
    name: 'Administration',
    description: 'Modérez les comptes et les annonces de la plateforme.',
  },
]

export function HomePage() {
  const navigate = useNavigate()
  const [authenticated, setAuthenticated] = useState(isAuthenticated())
  const role = getRole()
  const userName = getUserName()

  function handleLogout() {
    logout()
    setAuthenticated(false)
    navigate('/', { replace: true })
  }

  return (
    <main
      data-testid="app-root"
      className="flex min-h-screen flex-col items-center justify-center gap-10 bg-slate-50 px-6 py-16 text-slate-900"
    >
      <div className="max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase">
          VolunteerConnect
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
          Mettons en relation bénévoles et associations
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Plateforme de gestion des missions bénévoles, des candidatures et des comptes.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/missions" className="rounded-xl border border-blue-200 bg-white px-6 py-3 font-bold text-blue-700 shadow-sm hover:border-blue-400 hover:bg-blue-50">
          Découvrir les missions
        </Link>
        {authenticated && role ? (
          <>
            <Link to={homePathForRole(role)} className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-md shadow-blue-200 hover:bg-blue-700">
              {userName ? `Mon espace, ${userName}` : 'Mon espace'}
            </Link>
            <button type="button" onClick={handleLogout} className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">
              Se déconnecter
            </button>
          </>
        ) : (
          <>
            <Link to="/register" className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-md shadow-blue-200 hover:bg-blue-700">
              Créer un compte
            </Link>
            <Link to="/login" className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">
              Se connecter
            </Link>
          </>
        )}
      </div>

      <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
        {spaces.map((space) => (
          <article
            key={space.name}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-base font-semibold text-slate-900">{space.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{space.description}</p>
          </article>
        ))}
      </div>
    </main>
  )
}
