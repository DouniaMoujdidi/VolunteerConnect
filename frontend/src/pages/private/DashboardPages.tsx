import { DashboardLayout } from '@/layouts/DashboardLayout'

type WorkspaceFeature = {
  title: string
  description: string
}
type WorkspaceProps = {
  space: 'benevole' | 'association'
  title: string
  subtitle: string
  features: WorkspaceFeature[]
}

function Workspace({ space, title, subtitle, features }: WorkspaceProps) {
  return (
    <DashboardLayout space={space} title={title} subtitle={subtitle}>
      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-900">{feature.title}</h2>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                Bientôt
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
          </article>
        ))}
      </div>
    </DashboardLayout>
  )
}

export function BenevoleDashboardPage() {
  return (
    <Workspace
      space="benevole"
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
      space="association"
      title="Espace association"
      subtitle="Publiez vos missions et gérez les bénévoles qui postulent."
      features={[
        {
          title: 'Mes missions',
          description: 'Créez et suivez les missions de votre association.',
        },
        {
          title: 'Demandes de participation',
          description: 'Traitez les candidatures reçues pour vos missions.',
        },
      ]}
    />
  )
}
