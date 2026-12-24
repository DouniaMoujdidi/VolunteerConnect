import { Link } from 'react-router-dom'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { CalendarIcon, MapPinIcon } from '@/components/ui/icons'
import type { Mission } from '@/types/mission'
import { formatMissionDate, formatPlacesDisponibles } from '@/utils/missionCatalogue'

type MissionCardProps = {
  mission: Mission
  categorieNom?: string
}

export function MissionCard({ mission, categorieNom }: MissionCardProps) {
  return (
    <article
      data-testid="mission-card"
      className="flex flex-col overflow-hidden rounded-2xl border border-[#daeaf3] bg-white shadow-sm transition hover:border-[#1a7ad9]/40 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#e2f1fe] to-[#eff9fd] px-5 py-4">
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1a7ad9] shadow-xs">
          {categorieNom ?? `Catégorie ${mission.categorieId}`}
        </span>
        {mission.placesRestantes > 0 && (
          <span className="text-xs font-semibold text-slate-600">
            {formatPlacesDisponibles(mission.placesRestantes)}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-lg font-bold text-[#19202c]">{mission.titre}</h2>
        {mission.association?.nom && (
          <p className="mt-1 text-sm font-semibold text-[#1a7ad9]">{mission.association.nom}</p>
        )}
        {mission.description && (
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{mission.description}</p>
        )}
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
          <p data-testid="mission-lieu" className="flex items-center gap-2">
            <MapPinIcon className="h-4 w-4 text-[#1a7ad9]" />
            {mission.lieu}
          </p>
          <p data-testid="mission-date" className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-[#1a7ad9]" />
            {formatMissionDate(mission.dateDebut)}
          </p>
        </div>
        <div className="mt-auto flex justify-end border-t border-[#eff9fd] pt-4">
          <Link to={`/missions/${mission.id}`} className={buttonClasses('primary')}>
            Voir détails
          </Link>
        </div>
      </div>
    </article>
  )
}
