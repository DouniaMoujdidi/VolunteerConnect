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
La checklist de qualité commune à toutes les stories est dans [`docs/DEFINITION_OF_DONE.md`](docs/DEFINITION_OF_DONE.md). Le template de PR (`.github/pull_request_template.md`) reprend ces points.

## Commits
Format : `type(ticket): message`
Types : `feat`, `fix`, `docs`, `test`, `chore`
Exemple : `feat(US-01): ajouter le formulaire d'inscription`

## Pull Requests
- 1 approbation obligatoire avant le merge
- Une PR = un ticket
