# Definition of Done (DoD)

> Source de vérité du projet. Une story ne passe en **Terminé** que si **tous** les points ci-dessous sont validés.
> Les *critères d'acceptation* sont propres à chaque story ; la DoD est le niveau de qualité commun à toutes.

## Développement
- [ ] Le code respecte les conventions du projet (structure, nommage, TypeScript strict).
- [ ] Aucun secret ni fichier `.env` committé (seul `.env.example` est mis à jour).
- [ ] Aucun `console.log`, code de debug, code mort ou commentaire inutile.
- [ ] Les dépendances ajoutées sont justifiées et à jour.

## Qualité & tests
- [ ] Le build passe (`npm run build` côté front, `mvn verify` côté back).
- [ ] Le lint passe (`npm run lint`).
- [ ] Les tests unitaires/intégration sont ajoutés ou mis à jour et passent.
- [ ] La CI est verte.
- [ ] SonarQube ne remonte aucun bug bloquant/critique ni nouvelle dette non justifiée.

## Revue
- [ ] La Pull Request est approuvée par au moins 1 personne.
- [ ] Tous les commentaires de revue sont résolus.
- [ ] Aucune régression fonctionnelle constatée.

## Fonctionnel
- [ ] Tous les critères d'acceptation de la story sont remplis et vérifiés.
- [ ] Le comportement est validé sur l'environnement de développement.
- [ ] L'UI est vérifiée sur les espaces concernés (bénévole / association / admin).

## Documentation
- [ ] Le README et/ou `docs/` sont mis à jour si le comportement ou l'usage change.
- [ ] La documentation d'API (OpenAPI/Swagger) est à jour pour les endpoints touchés.

## Process
- [ ] La branche et les commits référencent la clé du ticket (ex. `VL-13`).
- [ ] La PR est liée au ticket Jira et mergée via PR (aucun push direct sur `dev`/`main`).
- [ ] Le ticket passe en « Terminé » uniquement après validation de tous les points ci-dessus.
