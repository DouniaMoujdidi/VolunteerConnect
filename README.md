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

## Commits

Format : `type(ticket): message`
Types : `feat`, `fix`, `docs`, `test`, `chore`
Exemple : `feat(US-01): ajouter le formulaire d'inscription`

## Pull Requests

- 1 approbation obligatoire avant le merge
- Une PR = un ticket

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
