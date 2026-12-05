# VolunteerConnect

Plateforme qui met en relation bénévoles et associations.

## Stack
- Backend : Spring Boot
- Frontend : React (Vite)
- Base de données : PostgreSQL

## Structure
- `backend/` : API
- `frontend/` : interface web
- `docs/` : documentation
- `infra/` : DevOps (Docker Compose, Jenkins, SonarQube)

## Branches
- `main` : version stable, protégée, aucun push direct
- `dev` : branche d'intégration de l'équipe, protégée, merge uniquement via Pull Request
- `feature/...` : une branche par ticket, créée depuis `dev`
  - Story : `feature/US-01-creer-compte`
  - Tâche : `feature/T-08-modele-donnees`

## Workflow
1. Créer une branche `feature/...` depuis `dev`
2. Commiter puis pousser la branche
3. Ouvrir une Pull Request vers `dev`
4. Faire relire par 1 personne, puis merger
5. En fin de sprint : Pull Request de `dev` vers `main`

## Definition of Done
La checklist de qualité commune aux éléments du backlog est dans [`docs/DEFINITION_OF_DONE.md`](docs/DEFINITION_OF_DONE.md), qu'il s'agisse de User Stories ou de tâches techniques. Les templates de PR reprennent ces points.

## Commits
Format : `type(ticket): message`
Types : `feat`, `fix`, `docs`, `test`, `chore`
Exemple : `feat(US-01): ajouter le formulaire d'inscription`

## Pull Requests
- 1 approbation obligatoire avant le merge
- Une PR = un ticket
- Deux templates sont disponibles dans `.github/PULL_REQUEST_TEMPLATE/` :
  - `feature_pr.md` : PR `feature/...` → `dev` (ticket Jira, tests, revue de code)
  - `release_pr.md` : PR `dev` → `main` (validation globale : tests backend/frontend, Jenkins, Quality Gate SonarQube, bugs bloquants, préparation de la livraison)
- GitHub ne sélectionne pas automatiquement le template selon la branche cible : choisir le template approprié à la création de chaque PR.
