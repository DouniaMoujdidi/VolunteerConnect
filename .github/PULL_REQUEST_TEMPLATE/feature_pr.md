## Ticket
<!-- Clé du ticket Jira, ex. VL-13 -->
Relates to VL-XX

## Objectif
<!-- Résumé en 1-2 phrases -->

## Changements
-
-

## Vérifications
<!-- Ne cochez que les points du composant concerné (backend ou frontend) et supprimez/complétez selon le besoin. -->
### Backend (Java/Spring Boot)
- [ ] `mvn verify` OK
- [ ] Tests unitaires/intégration ajoutés / mis à jour et passants

### Frontend (React/TypeScript)
- [ ] `npm run lint` OK
- [ ] `npm run build` OK
- [ ] Tests ajoutés / mis à jour et passants
- [ ] UI vérifiée sur les espaces concernés (bénévole / association / admin)

### Général
- [ ] Aucun secret committé (`.env` ignoré, seul `.env.example` fourni)
- [ ] CI verte

## Definition of Done
<!-- Voir docs/DEFINITION_OF_DONE.md -->
- [ ] Code conforme aux conventions
- [ ] Tests et CI verts
- [ ] Critères d'acceptation ou de la tâche remplis
- [ ] PR approuvée par au moins 1 personne et commentaires résolus
- [ ] Documentation mise à jour si nécessaire
