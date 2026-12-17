import { Link } from 'react-router-dom'
import { DashboardLayout } from '@/layouts/DashboardLayout'

type WorkspaceFeature = {
  title: string
  description: string
  href?: string
}

type WorkspaceProps = {
  title: string
  subtitle: string
  features: WorkspaceFeature[]
}

function Workspace({ title, subtitle, features }: WorkspaceProps) {
  return (
    <DashboardLayout title={title} subtitle={subtitle}>
      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-900">{feature.title}</h2>
              {!feature.href && (
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  Bientôt
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
            {feature.href && (
              <Link to={feature.href} className="mt-3 inline-block text-sm font-semibold text-blue-700 underline">
                Voir les candidatures
              </Link>
            )}
          </article>
        ))}
      </div>
    </DashboardLayout>
  )
}

export function BenevoleDashboardPage() {
  return (
    <Workspace
      title="Espace bénévole"
      subtitle="Retrouvez vos missions et suivez vos candidatures."
      features={[
        {
          title: 'Missions disponibles',
          description: 'Parcourez les missions publiées par les associations.',
        },
        {
          title: 'Mes candidatures',
          description: 'Consultez l’état de vos inscriptions aux missions.',
        },
      ]}
    />
  )
}

export function AssociationDashboardPage() {
  return (
    <Workspace
      title="Espace association"
      subtitle="Publiez vos missions et gérez les bénévoles qui postulent."
      features={[
        {
          title: 'Mes missions',
          description: 'Créez et suivez les missions de votre association.',
        },
        {
          title: 'Demandes de participation',
          description: 'Consultez les candidatures reçues pour vos missions.',
          href: '/association/candidatures',
        },
      ]}
    />
  )
}

export function AdminDashboardPage() {
  return (
    <Workspace
      title="Espace administration"
      subtitle="Supervisez les comptes et les activités de la plateforme."
      features={[
        {
          title: 'Utilisateurs',
          description: 'Gérez les comptes des bénévoles et des associations.',
        },
        {
          title: 'Associations à valider',
          description: 'Vérifiez et validez les demandes d’inscription.',
        },
      ]}
    />
  )
}
