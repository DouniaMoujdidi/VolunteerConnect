export type AssociationPublique = {
  id: number
  nom: string
  descriptionCourte: string
}

export type Mission = {
  id: number
  titre: string
  description: string
  categorieId: number
  dateDebut: string
  dateFin: string
  lieu: string
  capacite: number
  dureeMinutes: number
  placesRestantes: number
  association: AssociationPublique
}
