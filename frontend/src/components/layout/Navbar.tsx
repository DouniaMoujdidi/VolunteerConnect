import { Link, NavLink } from 'react-router-dom'

const spaces = [
  { label: 'Bénévole', to: '/benevole' },
  { label: 'Association', to: '/association' },
  { label: 'Admin', to: '/admin' },
]

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link to="/" className="text-lg font-bold text-blue-600">
          VolunteerConnect
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          {spaces.map((space) => (
            <NavLink
              key={space.to}
              to={space.to}
              className={({ isActive }) =>
                isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
              }
            >
              {space.label}
            </NavLink>
          ))}
          <Link
            to="/login"
            className="rounded-md bg-blue-600 px-3 py-2 font-medium text-white hover:bg-blue-500"
          >
            Connexion
          </Link>
        </nav>
      </div>
    </header>
  )
}
