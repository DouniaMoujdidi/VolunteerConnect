import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getUserName, logout } from '@/services/auth'

type DashboardLayoutProps = {
  title: string
  subtitle: string
  children: ReactNode
}

export function DashboardLayout({ title, subtitle, children }: DashboardLayoutProps) {
  const navigate = useNavigate()
  const userName = getUserName()

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 px-4 py-8 text-slate-900 sm:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-white/95 px-5 py-4 shadow-lg shadow-blue-100/50">
          <Link to="/" className="text-lg font-extrabold tracking-tight text-slate-950">
            <span className="text-blue-600">Volunteer</span>Connect
          </Link>
          <div className="flex flex-wrap items-center gap-4">
            {userName && (
              <span className="text-sm text-slate-600">
                Bonjour, <strong className="font-semibold text-slate-900">{userName}</strong>
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
            >
              Se déconnecter
            </button>
          </div>
        </header>
        <section className="overflow-hidden rounded-2xl border border-blue-100 bg-white/95 p-6 shadow-xl shadow-blue-100/50 sm:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">{title}</h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </section>
      </div>
    </main>
  )
}
