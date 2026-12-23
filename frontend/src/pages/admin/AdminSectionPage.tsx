import { getUserName } from '@/services/auth'
import { Link } from 'react-router-dom'

type Props = { section: 'Tableau de bord' | 'Utilisateurs' | 'Missions' | 'Mon profil' | 'Paramètres' }

export function AdminSectionPage({ section }: Props) {
  return (
    <main className="min-h-[60vh] bg-slate-50 px-4 py-10 text-slate-900 sm:px-8">
      <section className="mx-auto max-w-4xl rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-extrabold">{section}</h1>
        {section === 'Tableau de bord' ? (
          <>
            <p className="mt-3 text-slate-600">Bienvenue dans l’espace d’administration de VolunteerConnect.</p>
            <Link to="/admin" className="mt-5 inline-block font-semibold text-blue-700 hover:underline">Consulter les associations</Link>
          </>
        ) : section === 'Mon profil' ? (
          <dl className="mt-4 space-y-2 text-slate-700">
            <div><dt className="inline font-semibold">Nom — </dt><dd className="inline">{getUserName() || 'Admin'}</dd></div>
            <div><dt className="inline font-semibold">Rôle — </dt><dd className="inline">Administrateur</dd></div>
          </dl>
        ) : <p className="mt-3 text-slate-600">Cette section sera disponible prochainement.</p>}
      </section>
    </main>
  )
}
