# VolunteerConnect
**VolunteerConnect** est une plateforme web collaborative qui met en relation les bénévoles et les associations afin de faciliter la découverte, l'organisation et la gestion des missions de bénévolat.

Le projet est développé par une équipe de cinq personnes selon une approche **Agile Scrum**, avec un suivi des activités dans Jira et une gestion collaborative du code source sur GitHub.

## Fonctionnalités principales

### Bénévoles
- Créer et gérer un compte.
- Rechercher et consulter les missions disponibles.
- S'inscrire aux missions de bénévolat.
- Suivre l'état des inscriptions.

### Associations
- Gérer leur profil.
- Publier et gérer des missions.
- Consulter et traiter les demandes de participation.
- Suivre les inscriptions aux missions.

### Administration
- Gérer les utilisateurs et les associations.
- Valider les associations.
- Superviser les missions et les activités de la plateforme.

## Stack technique

| Composant | Technologies |
|---|---|
| Backend | Java, Spring Boot |
| Frontend | React, Vite |
| Base de données | PostgreSQL |
| Conteneurisation | Docker, Docker Compose |
| CI/CD | Jenkins |
| Qualité du code | SonarQube |
| Gestion de projet | Jira, Agile Scrum |
| Versionnement | Git, GitHub |

Les technologies et outils sont intégrés progressivement au cours du développement.

## Architecture du projet

VolunteerConnect repose sur une architecture **client–serveur**, avec une séparation entre l'interface utilisateur, l'API backend et la base de données.

```text
                  ┌──────────────────────┐
                  │       Frontend       │
                  │     React + Vite     │
                  └──────────┬───────────┘
                             │
                          API REST
                             │
                  ┌──────────▼───────────┐
                  │       Backend        │
                  │     Spring Boot      │
                  └──────────┬───────────┘
                             │
                  ┌──────────▼───────────┐
                  │    Base de données   │
                  │      PostgreSQL      │
                  └──────────────────────┘
```

## Structure du repository

```text
VolunteerConnect/
├── backend/             # API REST Spring Boot
├── frontend/            # Application web React
├── docs/                # Documentation et conception
├── infra/               # Infrastructure et DevOps
├── .github/             # Configuration GitHub et modèles de PR
├── .gitignore
└── README.md
```


## Architecture du backend

Le backend Spring Boot adopte une architecture monolithique
modulaire, organisée par domaines fonctionnels :

- `auth/` : authentification
- `user/` : utilisateurs
- `association/` : associations
- `mission/` : missions
- `participation/` : participations
- `notification/` : notifications
- `admin/` : administration
- `config/` : configuration technique
- `common/` : composants partagés

Chaque module est structuré selon ses besoins en :
`controller/`, `service/`, `repository/`, `dto/`,
`entity/` et `mapper/`.

Les fonctionnalités métier seront développées progressivement
dans les tickets Jira correspondants.

## Gestion de versions

Le projet adopte une stratégie Git basée sur trois types de branches :

| Branche | Rôle |
|---|---|
| `main` | Versions stables et validées |
| `dev` | Intégration des développements |
| `feature/...` | Développement d'un ticket Jira |

### Règles de collaboration

- Aucun push direct sur `main` ou `dev`.
- Chaque développement est réalisé sur une branche dédiée.
- Les branches de fonctionnalité sont créées depuis `dev`.
- Les modifications sont intégrées uniquement via Pull Request.
- Une approbation par un autre membre de l'équipe est requise avant la fusion.
- Les branches sont synchronisées avec `dev` lorsque nécessaire.

### Convention de nommage des branches

Chaque branche doit référencer la clé du ticket Jira associé.

Format :

`feature/CLE-JIRA-description`

Exemples :

```text
feature/VL-10-postgresql
feature/VL-11-modele-donnees
feature/VL-12-backend
```

## Démarrage du développement

### 1. Cloner le repository

```bash
git clone <URL_DU_REPOSITORY>
cd VolunteerConnect
```

### 2. Récupérer la branche d'intégration

```bash
git switch dev
git pull origin dev
```

### 3. Créer une branche de travail

```bash
git switch -c feature/VL-10-postgresql
```

Chaque développeur utilise la clé Jira correspondant à son propre ticket.

## Workflow de développement

Le cycle de développement suit les étapes suivantes :

1. **Jira :** sélectionner un ticket du Sprint et le passer à `En cours`.
2. **Git :** synchroniser la branche `dev` et créer une branche `feature/...`.
3. **Développement :** implémenter les modifications et effectuer les tests nécessaires.
4. **Commit :** enregistrer les changements avec la clé du ticket Jira.
5. **GitHub :** pousser la branche et ouvrir une Pull Request vers `dev`.
6. **Code Review :** faire examiner les modifications par un autre membre.
7. **Intégration :** fusionner après approbation et validation des contrôles applicables.
8. **Jira :** passer le ticket à `Done` après validation du travail.

**En fin de Sprint**, une Pull Request de `dev` vers `main` permet de préparer une version stable.

## Convention des commits

Les messages de commit suivent une convention commune afin de faciliter la lecture de l'historique Git et la traçabilité dans Jira.

Format :

`type(CLE-JIRA): description`

| Type | Utilisation |
|---|---|
| `feat` | Nouvelle fonctionnalité |
| `fix` | Correction de bug |
| `docs` | Documentation |
| `test` | Tests |
| `refactor` | Refactorisation |
| `chore` | Configuration et maintenance |
| `ci` | Intégration et livraison continues |

Exemples :

```bash
git commit -m "chore(VL-10): configurer PostgreSQL"
git commit -m "docs(VL-11): ajouter le modele de donnees"
git commit -m "feat(VL-12): initialiser le backend Spring Boot"
```

## Pull Requests et revue de code

Toute modification destinée aux branches partagées doit passer par une Pull Request.

### Feature Pull Request

**Source :** `feature/...`

**Destination :** `dev`

Règles :

- Associer la PR à un ticket Jira.
- Décrire clairement les modifications.
- Faire vérifier les tests applicables.
- Obtenir au moins une approbation d'un autre membre.
- Résoudre les commentaires bloquants avant la fusion.

Exemple de titre :

`VL-10 - Configuration PostgreSQL`

### Release Pull Request

**Source :** `dev`

**Destination :** `main`

Cette PR permet de regrouper les développements validés, de vérifier la stabilité de la version et de préparer sa livraison.

Une Release PR peut regrouper plusieurs tickets Jira.

## Intégration Jira et GitHub

Le repository GitHub est connecté à Jira pour assurer la traçabilité des développements.

Chaque branche, commit et Pull Request doit référencer la clé Jira du ticket concerné.

Exemple :

| Élément | Référence |
|---|---|
| Ticket Jira | `VL-10` |
| Branche Git | `feature/VL-10-postgresql` |
| Commit | `chore(VL-10): configurer PostgreSQL` |
| Pull Request | `VL-10 - Configuration PostgreSQL` |

Cette convention permet de consulter les activités de développement directement depuis les tickets Jira.

## Organisation Agile Scrum

Le projet est développé de manière itérative en **5 Sprints d'une semaine**.

L'équipe utilise les cérémonies Scrum suivantes :

- **Sprint Planning :** définir l'objectif et sélectionner les tickets du Sprint.
- **Daily Scrum :** synchroniser les membres et identifier les blocages.
- **Backlog Refinement :** clarifier et préparer les prochains tickets.
- **Sprint Review :** présenter les fonctionnalités réalisées.
- **Sprint Retrospective :** identifier les améliorations pour le Sprint suivant.

Le suivi du travail est centralisé dans Jira :

`À faire → En cours → En revue → Done`

## Intégration et livraison continues

L'équipe prévoit d'utiliser **Jenkins** pour automatiser les processus de CI/CD.

- **Continuous Integration :** compilation, tests et contrôles de qualité.
- **Continuous Delivery :** préparation de versions déployables après validation des contrôles.
- **Déploiement :** déclenchement après validation humaine, sans déploiement automatique en production à chaque commit.

L'objectif est de maintenir une branche `dev` intégrable et une branche `main` stable.

## Bonnes pratiques

- Respecter les conventions Git et les clés Jira.
- Éviter les commits volumineux et mélanger plusieurs tickets.
- Vérifier les modifications avant chaque Pull Request.
- Exécuter les tests pertinents avant la fusion.
- Ne jamais publier les fichiers `.env`, mots de passe ou autres secrets.
- Maintenir la documentation à jour.
- Favoriser la revue de code et la collaboration entre les membres.

---

**VolunteerConnect — Projet collaboratif de génie logiciel**

*Agile Scrum · Jira · GitHub · Spring Boot · React · PostgreSQL · Docker · Jenkins*


## PostgreSQL avec Docker Compose

PostgreSQL est utilisé comme base de données du projet. Docker Compose permet à chaque membre de l'équipe de disposer du même environnement de développement.

### Prérequis

- Docker Desktop installé et démarré.
- Docker Compose disponible.

### Configuration

Créer un fichier `.env` dans le dossier `infra/` contenant les variables suivantes :

```env
DB_NAME=volunteerconnect
DB_USER=volunteer_user
DB_PASSWORD=change_me_local
```

Adapter les valeurs selon la configuration de l'équipe.

Avant la première migration Flyway V5, renseigner `ADMIN_EMAIL` et
`ADMIN_PASSWORD_HASH` dans `infra/.env`. La migration crée le compte avec le rôle
`ADMIN` et vérifie que le hash fourni est au format BCrypt. Générer ce hash avec
`BCryptPasswordEncoder` (comme dans `PasswordConfig`) et choisir un e-mail qui
n’est pas déjà utilisé par un autre compte. Ces valeurs sont nécessaires
uniquement lors de la première application de V5; ne jamais mettre un mot de
passe en clair dans une migration ou dans Git.

**Important :** le fichier `.env` ne doit pas être poussé sur GitHub. Ajouter `infra/.env` au fichier `.gitignore`. Versionner uniquement `infra/.env.example`, sans véritables secrets.

### Démarrer PostgreSQL

Depuis le dossier `infra/` :

```bash
docker compose up -d
```

Ou depuis la racine du projet :

```bash
docker compose --env-file infra/.env -f infra/compose.yaml up -d
```

### Vérifier le démarrage

```bash
docker compose ps
```

Consulter les logs :

```bash
docker compose logs postgres
```

### Connexion à la base de données

Paramètres de connexion dans DBeaver ou IntelliJ :

| Paramètre | Valeur                  |
| --------- | ----------------------- |
| Host      | `localhost`             |
| Port      | `5432`                  |
| Database  | Valeur de `DB_NAME`     |
| Username  | Valeur de `DB_USER`     |
| Password  | Valeur de `DB_PASSWORD` |

Tester la connexion depuis le client PostgreSQL choisi.

### Arrêter PostgreSQL

Pour arrêter le conteneur en conservant les données :

```bash
docker compose down
```

Pour supprimer également le volume et les données :

```bash
docker compose down -v
```

**Attention :** `down -v` supprime définitivement les données stockées dans le volume Docker.

