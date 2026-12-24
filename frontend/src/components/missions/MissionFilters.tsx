import type { FormEvent } from 'react'
import { ActionButton } from '@/components/ui/button'
import type { CategoryOption } from '@/services/registration'
import type { MissionFilters as Filtres } from '@/utils/missionCatalogue'

type MissionFiltersProps = {
  valeurs: Filtres
  categories: CategoryOption[]
  lieux: string[]
  onChange: (filtres: Filtres) => void
  onSubmit: () => void
  onReset: () => void
}

export function MissionFilters({
  valeurs,
  categories,
  lieux,
  onChange,
  onSubmit,
  onReset,
}: MissionFiltersProps) {
  function soumettre(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={soumettre} className="mt-7 rounded-2xl bg-white p-5 shadow-sm shadow-[#1a7ad9]/10">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          aria-label="Rechercher une mission"
          placeholder="Rechercher une mission, une association, un mot-clé"
          value={valeurs.motCle}
          onChange={(e) => onChange({ ...valeurs, motCle: e.target.value })}
          className="form-input mt-0 flex-1"
        />
        <ActionButton type="submit" size="md" className="rounded-xl font-bold">
          Rechercher
        </ActionButton>
      </div>

      <div className="mt-4 grid gap-3 border-t border-[#e2f1fe] pt-4 sm:grid-cols-3">
        <label className="block text-xs font-semibold text-slate-500">
          Cause
          <select
            aria-label="Filtrer par cause"
            value={valeurs.causeId}
            onChange={(e) => onChange({ ...valeurs, causeId: e.target.value })}
            className="form-input mt-1 text-sm"
          >
            <option value="">Toutes les causes</option>
            {categories.map((categorie) => (
              <option key={categorie.id} value={String(categorie.id)}>{categorie.nom}</option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-semibold text-slate-500">
          Lieu
          <select
            aria-label="Filtrer par lieu"
            value={valeurs.lieu}
            onChange={(e) => onChange({ ...valeurs, lieu: e.target.value })}
            className="form-input mt-1 text-sm"
          >
            <option value="">Tous les lieux</option>
            {lieux.map((lieuOption) => (
              <option key={lieuOption} value={lieuOption}>{lieuOption}</option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <ActionButton variant="secondary" className="w-full rounded-xl py-2.5" onClick={onReset}>
            Réinitialiser
          </ActionButton>
        </div>
      </div>
    </form>
  )
}
