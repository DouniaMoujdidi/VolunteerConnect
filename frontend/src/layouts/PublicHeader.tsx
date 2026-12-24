import { Link } from 'react-router-dom'
import { Brand } from '@/components/ui/Brand'
import { ActionLink } from '@/components/ui/button'
import { getRole, homePathForRole, isAuthenticated } from '@/services/auth'

const LIENS_PUBLICS = [
  { label: 'Accueil', to: '/' },
  { label: 'Missions', to: '/missions' },
  { label: 'Associations', to: '/register/association' },
  { label: 'À propos', to: '/#a-propos' },
]

type PublicHeaderProps = {
  activePath?: string
}

export function PublicHeader({ activePath = '/missions' }: PublicHeaderProps) {
  const authentifie = isAuthenticated()
  const role = getRole()

  return (
    <header className="border-b border-[#daeaf3] bg-white">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Brand />
        <nav
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600"
          aria-label="Navigation principale"
        >
          {LIENS_PUBLICS.map(({ label, to }) => {
            const actif = to === activePath
            return (
              <Link
                key={label}
                to={to}
                className={actif ? 'font-semibold text-[#1a7ad9]' : 'hover:text-[#1a7ad9]'}
                {...(actif ? { 'aria-current': 'page' as const } : {})}
              >
                {label}
              </Link>
            )
          })}
        </nav>
        {authentifie && role ? (
          <ActionLink to={homePathForRole(role)}>Mon espace</ActionLink>
        ) : (
          <ActionLink to="/login">Se connecter</ActionLink>
        )}
      </div>
    </header>
  )
}
