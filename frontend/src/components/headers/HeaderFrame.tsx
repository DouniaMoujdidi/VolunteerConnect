import { AccountIcon } from './AccountIcon'
import { LogoutDialog } from './LogoutDialog'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getUserName, logout } from '@/services/auth'
import logo from '@/assets/volunteerconnect-logo.png'

export type HeaderLink = { label: string; to: string }

type HeaderFrameProps = {
  label: string
  home: string
  links: HeaderLink[]
  accountBase?: '/benevole' | '/association'
  accountLabel?: string
  action?: HeaderLink
}

export function HeaderFrame({ label, home, links, accountBase, accountLabel, action }: HeaderFrameProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const visitor = !accountBase

  useEffect(() => {
    if (!menuOpen) return
    function outside(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [menuOpen])

  function requestLogout() {
    setMenuOpen(false)
    dialogRef.current?.showModal()
  }

  function confirmLogout() {
    dialogRef.current?.close()
    logout()
    navigate('/', { replace: true })
  }

  return (
    <header className="sticky top-0 z-50 border-t-4 border-blue-500 bg-white shadow-sm">
      <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-x-5 px-4 sm:px-7 lg:flex-nowrap">
        <Link to={home} aria-label="VolunteerConnect, accueil" className="shrink-0 py-2">
          <img src={logo} alt="VolunteerConnect" className="h-11 w-44 object-contain mix-blend-multiply sm:h-12 sm:w-48" />
        </Link>
        <nav aria-label={'Navigation ' + label}
          className="order-3 -mx-4 flex w-[calc(100%+2rem)] overflow-x-auto px-4 lg:order-none lg:mx-0 lg:w-auto lg:flex-1 lg:justify-center lg:px-0">
          {links.map(({ label, to }) => {
            const active = pathname === to || (to !== home && pathname.startsWith(to + '/'))
            return (
              <Link key={to} to={to} aria-current={active ? 'page' : undefined} className={
                'flex min-h-12 shrink-0 items-center border-b-[3px] px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 lg:min-h-[4.25rem] lg:px-4 ' +
                (active ? 'border-blue-500 text-slate-950' : 'border-transparent text-slate-600 hover:border-blue-200 hover:text-blue-700')
              }>{label}</Link>
            )
          })}
        </nav>
        {visitor ? (
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Link to="/login" className="rounded-xl border border-slate-200 px-3 py-2 text-slate-700 hover:bg-blue-50">Connexion</Link>
            <Link to="/register" className="rounded-xl bg-blue-600 px-3 py-2 text-white hover:bg-blue-700">S’inscrire</Link>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {action && (
              <Link to={action.to} className="rounded-xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                {action.label}
              </Link>
            )}
            <div ref={menuRef} className="relative">
              <button ref={triggerRef} type="button" aria-label={'Menu du compte ' + accountLabel} aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-bold text-slate-900 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600">
                <span className="grid size-8 place-items-center rounded-full bg-blue-500 text-white">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
                    <circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0Z" />
                  </svg>
                </span>
                {accountLabel}
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"
                  className={'size-4 transition-transform ' + (menuOpen ? 'rotate-180' : '')}>
                  <path d="m5 7 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-64 max-w-[85vw] rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-lg">
                  <div className="flex items-center gap-3 px-1 pb-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600">
                      <AccountIcon kind="user" />
                    </span>
                    <div className="min-w-0">
                      <p className="break-words font-bold">{getUserName() || accountLabel || 'Utilisateur'}</p>
                      <p className="text-sm text-slate-500">Utilisateur connecté</p>
                    </div>
                  </div>
                  <div className="space-y-1 border-y border-slate-200 py-2">
                    <Link onClick={() => setMenuOpen(false)} to={accountBase + '/profil'}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 font-medium hover:bg-blue-50">
                      <AccountIcon kind="profile" /> Mon profil
                    </Link>
                    <Link onClick={() => setMenuOpen(false)} to={accountBase + '/parametres'}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 font-medium hover:bg-blue-50">
                      <AccountIcon kind="settings" /> Paramètres
                    </Link>
                  </div>
                  <button type="button" onClick={requestLogout}
                    className="mt-2 flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left font-medium hover:bg-rose-50">
                    <span className="text-rose-600"><AccountIcon kind="logout" /></span> Déconnexion
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {!visitor && (
        <LogoutDialog ref={dialogRef}
          onCancel={() => { dialogRef.current?.close(); triggerRef.current?.focus() }}
          onConfirm={confirmLogout} />
      )}
    </header>
  )
}
