import { HeaderFrame } from './HeaderFrame'

export function BenevoleHeader() {
  return <HeaderFrame label="benevole" home="/benevole" accountBase="/benevole" accountLabel="Bénévole" links={[
    { label: 'Accueil', to: '/benevole' },
    { label: 'Explorer les missions', to: '/benevole/missions' },
    { label: 'Mes candidatures', to: '/benevole/candidatures' },
  ]} />
}
