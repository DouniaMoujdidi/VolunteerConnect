import { useState } from 'react'
import { MissionCard } from '@/components/missions/MissionCard'
import { MissionFilters } from '@/components/missions/MissionFilters'
import { MissionResultsToolbar } from '@/components/missions/MissionResultsToolbar'
import { ActionButton } from '@/components/ui/button'
import { StatusPanel } from '@/components/ui/StatusPanel'
import { useMissionCatalogue } from '@/hooks/useMissionCatalogue'
import { PublicHeader } from '@/layouts/PublicHeader'
import {
  FILTRES_VIDES,
  extraireLieux,
  filtrerMissions,
  type MissionFilters as Filtres,
  type MissionSort,
} from '@/utils/missionCatalogue'

export function MissionCataloguePage() {
  const { missions, categories, error } = useMissionCatalogue()
  const [formulaire, setFormulaire] = useState<Filtres>(FILTRES_VIDES)
  const [filtres, setFiltres] = useState<Filtres>(FILTRES_VIDES)
  const [tri, setTri] = useState<MissionSort>('pertinence')

  const nomsCategories = new Map(categories.map((categorie) => [categorie.id, categorie.nom]))
  const lieux = extraireLieux(missions ?? [])
  const missionsAffichees = missions ? filtrerMissions(missions, filtres, tri) : []

  function reinitialiserFiltres() {
    setFormulaire(FILTRES_VIDES)
    setFiltres(FILTRES_VIDES)
  }

  return (
    <div data-testid="mission-catalogue" className="min-h-screen bg-[#f6fafc] text-[#19202c]">
      <PublicHeader />

      <section className="bg-[#e2f1fe]">
        <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#19202c] sm:text-4xl">
            Découvrir les missions
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Trouvez une mission bénévole qui correspond à vos envies et à votre disponibilité
          </p>
          <MissionFilters
            valeurs={formulaire}
            categories={categories}
            lieux={lieux}
            onChange={setFormulaire}
            onSubmit={() => setFiltres(formulaire)}
            onReset={reinitialiserFiltres}
          />
        </div>
      </section>

      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        {error && (
          <StatusPanel
            testId="mission-error"
            tone="error"
            title="Le catalogue est momentanément indisponible"
            description={error}
          />
        )}

        {!error && missions === null && (
          <p data-testid="mission-loading" role="status" className="text-sm text-slate-600">
            Chargement des missions...
          </p>
        )}

        {!error && missions && (
          <>
            <MissionResultsToolbar
              count={missionsAffichees.length}
              tri={tri}
              onTriChange={setTri}
            />

            {missions.length === 0 && (
              <StatusPanel
                testId="mission-empty"
                title="Aucune mission publiée pour le moment"
                description="Revenez bientôt : de nouvelles missions seront disponibles dès leur publication."
              />
            )}

            {missions.length > 0 && missionsAffichees.length === 0 && (
              <StatusPanel
                testId="mission-no-results"
                title="Aucune mission ne correspond à votre recherche"
                action={
                  <ActionButton onClick={reinitialiserFiltres}>Voir toutes les missions</ActionButton>
                }
              />
            )}

            {missionsAffichees.length > 0 && (
              <section className="grid gap-5 lg:grid-cols-2" aria-label="Missions publiées">
                {missionsAffichees.map((mission) => (
                  <MissionCard
                    key={mission.id}
                    mission={mission}
                    categorieNom={nomsCategories.get(mission.categorieId)}
                  />
                ))}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  )
}
