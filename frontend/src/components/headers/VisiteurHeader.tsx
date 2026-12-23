import { HeaderFrame } from './HeaderFrame'

export function VisiteurHeader() {
  return <HeaderFrame label="visiteur" home="/" links={[
    { label: 'Accueil', to: '/' },
    { label: 'Explorer les missions', to: '/missions' },
  ]} />
}
