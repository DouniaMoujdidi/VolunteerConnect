import { getUserName } from '@/services/auth'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export function WorkspaceSectionPage({ space, title }: {
  space: 'benevole' | 'association'
  title: string
}) {
  return (
    <DashboardLayout space={space} title={title} subtitle={title === 'Mon profil' ? 'Informations du compte connecté.' : 'Espace ' + (space === 'benevole' ? 'bénévole' : 'association') + '.'}>
      {title === 'Mon profil'
        ? <p className="font-semibold text-slate-700">{getUserName() || 'Utilisateur connecté'}</p>
        : <p className="text-slate-600">Cette section sera disponible prochainement.</p>}
    </DashboardLayout>
  )
}
