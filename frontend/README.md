# VolunteerConnect — Frontend

Squelette de l'interface web de VolunteerConnect : **React + TypeScript + Vite** avec **Tailwind CSS**.

## Démarrage

```bash
npm install
npm run dev
```

Copier `.env.example` vers `.env` puis ajuster les variables.

## Scripts

- `npm run dev` : serveur de développement Vite
- `npm run build` : vérification TypeScript + build de production
- `npm run typecheck` : vérification TypeScript seule
- `npm run lint` : analyse statique avec Oxlint
- `npm run lint:fix` : lint avec correction automatique
- `npm run test` : tests unitaires et d'intégration (Vitest)
- `npm run test:watch` : tests en mode watch
- `npm run test:coverage` : tests avec rapport de couverture
- `npm run preview` : prévisualisation du build

## Structure

```text
src/
├── assets/       # images, icônes, polices
├── components/   # composants réutilisables
│   ├── error/    # gestion des erreurs (ErrorBoundary, RouteError...)
│   └── ui/       # primitives d'interface (Button, Card, Input...)
├── config/       # configuration applicative (env, etc.)
├── constants/    # valeurs constantes (routes, rôles, app)
├── hooks/        # hooks React réutilisables
├── pages/        # pages associées aux routes
│   ├── admin/        # espace administrateur
│   ├── association/  # espace association
│   ├── benevole/     # espace bénévole
│   └── public/       # pages publiques (accueil, connexion, inscription...)
├── router/       # définition des routes
├── services/     # appels API et logique métier distante
├── styles/       # styles globaux
├── test/         # configuration et tests
│   ├── integration/
│   ├── unit/
│   └── setup.ts
├── types/        # types et interfaces TypeScript
└── utils/        # fonctions utilitaires pures
```

Les dossiers vides sont conservés via `.gitkeep`.

## Conventions

- La logique métier et les appels réseau vivent dans `services/`, jamais dans les composants.
- Les types partagés sont centralisés dans `types/` et exportés via `types/index.ts`.
- Les valeurs réutilisables (routes, rôles, libellés) vont dans `constants/`.
- Les composants d'interface génériques restent dans `components/ui/`.
- Chaque page est un point d'entrée fin : elle compose des composants et consomme des hooks/services.
- Les imports utilisent l'alias `@/` vers `src/` (ex. `import { router } from '@/router'`).
- Les tests unitaires ciblent les fonctions/services isolés ; les tests d'intégration vérifient l'assemblage (App, router, providers).
