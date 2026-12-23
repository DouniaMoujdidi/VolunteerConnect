import { HeaderFrame } from './HeaderFrame'

export function AssociationHeader() {
  return <HeaderFrame label="association" home="/association" accountBase="/association" accountLabel="Association"
    links={[
      { label: 'Accueil', to: '/association' },
      { label: 'Mes missions', to: '/association/missions' },
      { label: 'Candidatures', to: '/association/candidatures' },
    ]}
    action={{ label: '+ Créer une mission', to: '/association/missions/nouvelle' }} />
}
