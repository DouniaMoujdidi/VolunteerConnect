import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'

export function LandingPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">VolunteerConnect</h1>
        <p className="mt-2 text-slate-600">
          La plateforme qui met en relation les bénévoles et les associations.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card title="Bénévoles">
          <p>Trouvez des missions qui vous correspondent et suivez vos candidatures.</p>
        </Card>
        <Card title="Associations">
          <p>Publiez vos missions et gérez les bénévoles qui postulent.</p>
        </Card>
        <Card title="Administration">
          <p>Modérez les comptes et les annonces de la plateforme.</p>
        </Card>
      </div>
      <div className="flex gap-3">
        <Link
          to="/login"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
        >
          Se connecter
        </Link>
        <Link
          to="/register"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Créer un compte
        </Link>
      </div>
    </div>
  )
}
