## Ticket
<!-- Clé du ticket Jira (traçabilité). Ex. VL-13 -->
Relates to VL-XX

## Objectif
<!-- En 1-2 phrases : quel problème / besoin cette PR adresse. -->

## Changements
<!-- Liste concrète de ce qui a été modifié (périmètre de la revue). -->
-
-

## Vérifications
<!-- Preuves techniques exécutées pour CETTE PR. Cocher uniquement le périmètre touché. -->
- [ ] **Backend (Spring Boot)** : `mvn verify` OK (tests inclus)
- [ ] **Frontend (React/TS)** : `npm run lint`, `npm run build`, `npm run test` OK
- [ ] **Frontend UI** : vérifié sur les espaces concernés (bénévole / association / admin)
- [ ] **Infra/Docker** (si touché) : image build, `docker compose config` valide, service démarre
- [ ] Aucun secret committé (`.env` ignoré, seul `.env.example` versionné) ; CI verte

## Definition of Done
<!-- Porte de sortie avant merge : revalidation globale (qualité, revue, doc, critères d'acceptation). Détail : docs/DEFINITION_OF_DONE.md -->
- [ ] Critères d'acceptation du ticket remplis et validés
- [ ] DoD vérifiée (points applicables) ; PR approuvée, commentaires résolus, doc à jour si besoin
