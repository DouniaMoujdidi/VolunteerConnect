# Definition of Done (DoD)

> Source de vérité du projet. Un élément du backlog (User Story ou tâche technique) ne passe en **Terminé** que si **tous** les points ci-dessous sont validés.
> Les *critères d'acceptation* sont propres à chaque élément ; la DoD est le niveau de qualité commun aux éléments du backlog.

## Développement
- [ ] Le code respecte les conventions du projet (structure, nommage, TypeScript strict).
- [ ] Aucun secret ni fichier `.env` committé (seul `.env.example` est mis à jour).
- [ ] Aucun `console.log`, code de debug, code mort ou commentaire inutile.
- [ ] Les dépendances ajoutées sont justifiées et à jour.

## Qualité & tests
- [ ] Le build passe selon le composant concerné : `mvn verify` côté backend (Java/Spring Boot), `npm run build` côté frontend (React/TypeScript).
- [ ] Le lint passe côté frontend concerné (`npm run lint`).
- [ ] Les tests unitaires/intégration sont ajoutés ou mis à jour et passent.
- [ ] La CI est verte.
- [ ] Jenkins est vert (dès sa mise en service).
- [ ] Le Quality Gate SonarQube est passé (dès la mise en service de SonarQube) : aucun bug bloquant/critique ni nouvelle dette non justifiée.

## Revue
- [ ] La Pull Request est approuvée par au moins 1 personne.
- [ ] Tous les commentaires de revue sont résolus.
- [ ] Aucune régression fonctionnelle constatée.

## Fonctionnel
- [ ] Tous les critères d'acceptation de l'élément du backlog sont remplis et vérifiés.
- [ ] Le comportement est validé sur l'environnement de développement.
- [ ] L'UI est vérifiée sur les espaces concernés (bénévole / association / admin) pour les tickets frontend concernés.

## Documentation
- [ ] Le README et/ou `docs/` sont mis à jour si le comportement ou l'usage change.
- [ ] La documentation d'API (OpenAPI/Swagger) est à jour pour les endpoints touchés.

## Process
- [ ] La branche et les commits référencent la clé du ticket (ex. `VL-13`).
- [ ] La PR est liée au ticket Jira et mergée via PR (aucun push direct sur `dev`/`main`).
- [ ] Le ticket passe en « Terminé » uniquement après validation de tous les points ci-dessus.
