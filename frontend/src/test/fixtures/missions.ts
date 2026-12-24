import type { Mission } from '@/types/mission'
import type { CategoryOption } from '@/services/registration'

export const categoriesDisponibles: CategoryOption[] = [
  { id: 1, nom: 'Environnement' },
  { id: 2, nom: 'Éducation' },
]

export const missionsPubliees: Mission[] = [
  {
    id: 12,
    titre: 'Nettoyage de la plage',
    description: 'Collecte des déchets sur la plage de Mehdia.',
    categorieId: 1,
    dateDebut: '2027-01-15T09:00:00+01:00',
    dateFin: '2027-01-15T12:00:00+01:00',
    lieu: 'Plage de Mehdia, Kénitra',
    capacite: 20,
    dureeMinutes: 180,
    placesRestantes: 15,
    association: {
      id: 2,
      nom: 'Green Future',
      descriptionCourte: 'Association environnementale.',
    },
  },
  {
    id: 13,
    titre: 'Soutien scolaire',
    description: 'Accompagnement des élèves.',
    categorieId: 2,
    dateDebut: '2027-02-03T14:30:00+01:00',
    dateFin: '2027-02-03T16:30:00+01:00',
    lieu: 'Centre social de Rabat',
    capacite: 10,
    dureeMinutes: 120,
    placesRestantes: 1,
    association: {
      id: 3,
      nom: 'Solidarité Maroc',
      descriptionCourte: 'Association d’aide sociale.',
    },
  },
]
