# Guide OpenAPI et Swagger UI — VolunteerConnect

## 1. Objectif

VolunteerConnect adopte une approche **Contract-first** afin de définir et partager les interfaces REST avant leur implémentation.

Le contrat OpenAPI constitue la référence commune entre les équipes Backend et Frontend. Il décrit les endpoints, les structures de données, les règles métier, les conditions d'accès et les réponses HTTP.

Le contrat est enrichi progressivement au fil des sprints.

## 2. Organisation

| Fichier | Responsabilité |
| --- | --- |
| `backend/src/main/resources/static/openapi/openapi.yaml` | Contrat OpenAPI officiel |
| `backend/src/main/resources/application.properties` | Configuration Swagger UI |
| `docs/OPENAPI_GUIDE.md` | Guide d'utilisation et de maintenance |
| `docs/DEFINITION_OF_DONE.md` | Critères de qualité des contributions |

Le contrat utilise **OpenAPI 3.0.3** et est visualisé avec Swagger UI, intégré à Spring Boot via `springdoc-openapi`.

## 3. Démarrage de l'environnement

Depuis la racine du projet, accéder au dossier `infra` :

```bash
cd infra
```

Démarrer l'environnement Docker Compose :

```bash
docker compose up -d --build
```

Vérifier l'état des services :

```bash
docker compose ps
```

Pour reconstruire uniquement le backend après une modification :

```bash
docker compose up -d --build backend
```

### Accès à la documentation

| Ressource | URL |
| --- | --- |
| Swagger UI | [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html) |
| Contrat OpenAPI | [http://localhost:8080/openapi/openapi.yaml](http://localhost:8080/openapi/openapi.yaml) |
| Documentation générée | [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs) |

Swagger UI charge le contrat statique grâce aux propriétés suivantes :

```properties
springdoc.swagger-ui.url=/openapi/openapi.yaml
springdoc.swagger-ui.disable-swagger-default-url=true
```

**Important :** le contrat statique peut décrire des opérations qui ne sont pas encore implémentées. Leur présence dans Swagger UI ne garantit pas leur disponibilité côté backend.

La documentation générée par SpringDoc, accessible via `/v3/api-docs`, reflète les opérations détectées dans les contrôleurs du backend.

## 4. Authentification dans Swagger UI

VolunteerConnect utilise **Spring Security avec JWT**.

Les rôles disponibles sont `ADMIN`, `ASSOCIATION` et `BENEVOLE`.

Pour tester une opération protégée :

1. Se connecter via `POST /api/auth/login` afin d'obtenir un JWT.
2. Récupérer la valeur du champ `accessToken` dans la réponse.
3. Ouvrir Swagger UI et cliquer sur **Authorize**.
4. Coller la valeur du JWT dans `bearerAuth`, sans ajouter le préfixe `Bearer`.
5. Valider l'autorisation et fermer la fenêtre.
6. Sélectionner l'opération et cliquer sur **Try it out**.
7. Renseigner les paramètres ou le corps de la requête, puis cliquer sur **Execute**.

Swagger UI ajoute automatiquement l'en-tête :

```http
Authorization: Bearer <JWT>
```

En cas d'expiration du JWT, effectuer une nouvelle connexion et remplacer le jeton dans Swagger UI.

La consultation du catalogue des missions et des détails des missions publiées est **publique**. Les opérations de création, de candidature et d'administration restent soumises aux autorisations prévues par le contrat.

**Sécurité :** ne jamais enregistrer de mot de passe ou de JWT dans GitHub, les captures d'écran ou les documents partagés.

## 5. Utilisation du contrat par l'équipe

### Backend — Spring Boot

Les développeurs doivent respecter les opérations, les DTO, les validations, les règles métier, les autorisations et les codes HTTP définis dans `openapi.yaml`.

Les erreurs doivent respecter les formats documentés, notamment `ProblemDetail` lorsque celui-ci est prévu.

Les contrôles d'autorisation et les règles métier doivent être appliqués côté serveur, indépendamment des validations effectuées côté frontend.

### Frontend — React

Les développeurs utilisent le contrat pour :

- Définir les interfaces TypeScript.
- Construire les formulaires.
- Implémenter les appels REST.
- Préparer les mocks.
- Gérer les réponses et les erreurs HTTP.

Les mocks doivent correspondre aux structures, aux types de données et aux statuts définis dans le contrat.

Ils sont remplacés par les appels réels au fur et à mesure de l'intégration.

Toute divergence entre le contrat et les besoins du frontend doit être discutée avec les développeurs concernés.

## 6. Maintenance du contrat

Toute création ou modification d'une API suit le processus suivant :

1. Définir ou mettre à jour l'opération dans `openapi.yaml`.
2. Préciser les paramètres, les schémas, les règles métier, les conditions d'accès et les codes HTTP.
3. Documenter les exemples de requêtes et de réponses.
4. Partager et valider le contrat avec les développeurs concernés.
5. Implémenter les modifications Backend et Frontend.
6. Vérifier la conformité entre le contrat et les réponses réelles.

Les changements sont réalisés dans une branche Git et soumis à une **Pull Request vers `dev`**, conformément au workflow de l'équipe.

Toute modification d'API doit être accompagnée d'une mise à jour du contrat OpenAPI, réalisée en amont de l'implémentation ou dans la même Pull Request, selon la nature du changement.

Les modifications susceptibles d'affecter les fonctionnalités existantes doivent être communiquées aux développeurs concernés afin d'éviter les problèmes d'intégration.

## 7. Vérification

Avant de valider une modification du contrat, vérifier que :

- Le fichier YAML est syntaxiquement valide et respecte la spécification OpenAPI.
- Swagger UI charge correctement le contrat statique.
- Les endpoints, les schémas et les références `$ref` sont corrects.
- Les opérations publiques et protégées sont correctement documentées.
- Les rôles et les règles métier sont définis.
- Les codes HTTP et les formats d'erreur sont documentés.
- Les exemples de requêtes et de réponses sont cohérents.
- Les modifications du contrat sont partagées et validées avec les développeurs concernés.
- Les mocks frontend respectent le contrat OpenAPI.
- Les API déjà implémentées respectent le contrat.
- Les liens vers le contrat et les Pull Requests associées sont ajoutés aux tickets Jira concernés.

La conformité des nouvelles opérations est vérifiée après leur implémentation et leur intégration.

Les tests fonctionnels des endpoints sont réalisés dans leurs tickets de développement respectifs.

Les critères généraux de livraison sont définis dans `docs/DEFINITION_OF_DONE.md`.

---

**Projet :** VolunteerConnect  
**Approche :** Contract-first  
**Spécification :** OpenAPI 3.0.3  
**Documentation interactive :** Swagger UI