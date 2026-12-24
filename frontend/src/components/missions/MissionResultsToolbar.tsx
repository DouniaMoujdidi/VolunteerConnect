import { formatMissionCount, type MissionSort } from '@/utils/missionCatalogue'

type MissionResultsToolbarProps = {
  count: number
  tri: MissionSort
  onTriChange: (tri: MissionSort) => void
}

export function MissionResultsToolbar({ count, tri, onTriChange }: MissionResultsToolbarProps) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm font-medium text-slate-600">
        <strong className="font-bold text-[#19202c]">{formatMissionCount(count)}</strong>
      </p>
      <label className="flex items-center gap-2 text-sm text-slate-600">
        Trier par
        <select
          aria-label="Trier les missions"
          value={tri}
          onChange={(e) => onTriChange(e.target.value as MissionSort)}
          className="rounded-lg border border-[#daeaf3] bg-white px-3 py-1.5 text-sm font-semibold text-[#19202c] outline-none focus:border-[#1a7ad9]"
        >
          <option value="pertinence">Pertinence</option>
          <option value="date">Date la plus proche</option>
        </select>
      </label>
    </div>
  )
}
