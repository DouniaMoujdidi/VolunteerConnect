# Guide Pull Request

Ce guide explique comment utiliser les templates PR du projet (`.github/PULL_REQUEST_TEMPLATE/`).

## Comment ça marche

- Les templates disponibles sont :
  - `feature_pr.md` : pour une PR de `feature/...` vers `dev`.
  - `release_pr.md` : pour une PR de `dev` vers `main` (livraison).
- À l'ouverture d'une PR sur GitHub, le template s'affiche **pré-rempli dans la description** (sections + cases à cocher). Tu peux choisir le template via l'interface GitHub, ou ajouter `?template=feature_pr.md` (ou `release_pr.md`) à l'URL de création de PR.
- Les cases `[ ]` se cochent (`[x]`) directement dans la description au fil du travail (la description reste éditable).

## Exemple (feature)

### 1. Côté dev — préparer la branche

```bash
git switch dev
git pull origin dev
git switch -c feature/VL-13-login-page

# développement + commits
git commit -m "feat(VL-13): ajouter la page de connexion"
git push -u origin feature/VL-13-login-page
```

### 2. Côté dev — ouvrir la PR

- Ouvrir une PR `feature/VL-13-login-page` → `dev`.
- Choisir le template `feature_pr.md`.
- Titre : `VL-13 - Page de connexion`.
- Remplir la description, puis cocher les vérifications au fur et à mesure :

```md
## Ticket
Relates to VL-13

## Objectif
Permettre à un utilisateur de se connecter.

## Changements
- Ajout de la page Login + appel service auth

## Vérifications
- [x] **Frontend (React/TS)** : `npm run lint`, `npm run build`, `npm run test` OK
- [x] **Frontend UI** : vérifié sur les espaces concernés (bénévole / association / admin)
- [x] Aucun secret committé (`.env` ignoré, seul `.env.example` versionné) ; CI verte

## Definition of Done
- [x] Critères d'acceptation du ticket remplis et validés
- [ ] DoD vérifiée (points applicables) ; PR approuvée, commentaires résolus, doc à jour si besoin
```

> Cocher uniquement ce qui s'applique (ici pas de backend/Docker, donc non cochés). La DoD complète de référence : `docs/DEFINITION_OF_DONE.md`.

### 3. Côté reviewer

- Lire **Objectif** + **Changements** pour comprendre le périmètre.
- Vérifier la CI et les cases cochées (preuves réelles).
- Faire la revue de code et valider les critères d'acceptation du ticket.
- Laisser des commentaires (bloquants ou non) ; demander des corrections si nécessaire.
- **Approuver** seulement quand la DoD est satisfaite.

### 4. Côté dev — après la revue

- Répondre/traiter les commentaires, pousser les corrections.
- Re-cocher la DoD quand tout est résolu.
- Après approbation + CI verte : merge de la PR vers `dev` (pas de push direct).
- Passer le ticket Jira en `Terminé`.

## Rappel des rôles

- **Vérifications** = preuves techniques exécutées pour cette PR (commandes/build/tests/CI).
- **Definition of Done** = confirmation globale avant merge (qualité, revue, critères d'acceptation, doc, traçabilité). Détail : `docs/DEFINITION_OF_DONE.md`.
