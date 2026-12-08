# Definition of Done (DoD)

<!-- La DoD définit le niveau de qualité commun à tout le travail livré (User Story ou tâche technique). -->
<!-- À quoi ça sert : éviter les "presque fini", aligner l'équipe sur le même niveau de qualité, et décider objectivement quand un ticket peut passer en "Terminé". -->
<!-- Quand ça s'applique : à chaque ticket/PR, avant le merge et avant de passer le ticket en "Terminé". On vérifie les points pertinents selon le périmètre (frontend, backend, infra/Docker). -->

> Source de vérité du projet. Un élément du backlog ne passe en **Terminé** que si tous les points applicables ci-dessous sont validés.
> Les *critères d'acceptation* sont propres à chaque élément ; la DoD, elle, est le standard de qualité commun.

## 1. Code & conventions
<!-- Garantit un code lisible, maintenable et sûr. -->
- [ ] Le code respecte les conventions du projet (structure, nommage, TypeScript strict côté frontend / conventions Spring Boot côté backend).
- [ ] Aucun secret ni fichier `.env` committé (seuls les fichiers `.env.example` sont versionnés).
- [ ] Aucun code de debug, code mort ou dépendance inutile.

## 2. Qualité & vérifications
<!-- Prouve que le changement fonctionne et ne casse pas l'existant. Cocher uniquement ce qui concerne le périmètre touché. -->
- [ ] **Backend (Spring Boot)** : `mvn verify` passe (build + tests unitaires/intégration).
- [ ] **Frontend (React/Vite)** : `npm run lint`, `npm run build` et les tests (`npm run test`) passent.
- [ ] **Infra/Docker** (si touché) : l'image se build (`docker build`), la config est valide (`docker compose config`), et le service démarre (`docker compose up` / conteneur sain).
- [ ] La CI est verte sur la PR (et Jenkins/SonarQube Quality Gate lorsque mis en service).

## 3. Revue
<!-- Assure un second regard humain avant intégration. -->
- [ ] La Pull Request est approuvée par au moins 1 membre de l'équipe.
- [ ] Tous les commentaires de revue sont résolus.
- [ ] Aucune régression fonctionnelle constatée.

## 4. Fonctionnel & documentation
<!-- Confirme la valeur livrée et la transmissibilité. -->
- [ ] Les critères d'acceptation du ticket Jira sont remplis et validés.
- [ ] Le comportement est vérifié en environnement de développement (UI vérifiée sur les espaces concernés : bénévole / association / admin, si frontend).
- [ ] La documentation est mise à jour si nécessaire (`README`, `docs/`, OpenAPI/Swagger pour les endpoints touchés).

## 5. Clôture
<!-- Assure la traçabilité et la règle de fusion. -->
- [ ] La branche et les commits référencent la clé du ticket (ex. `VL-13`).
- [ ] La PR est liée au ticket Jira et mergée via PR (aucun push direct sur `dev`/`main`).
- [ ] Le ticket passe en « Terminé » uniquement après validation de tous les points applicables ci-dessus.
