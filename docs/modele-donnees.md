
# T08 - Modèle de données

## Diagramme de classes

```mermaid
classDiagram
direction TB

class Utilisateur {
    +Long id
    +String nom
    +String email
    +String motDePasse
    +Role role
    +String telephone
    +String ville
    +boolean actif
}

class Association {
    +Long id
    +String nom
    +String description
    +StatutAssociation statut
}

class Categorie {
    +Long id
    +String nom
}

class Mission {
    +Long id
    +String titre
    +String description
    +LocalDateTime date
    +String lieu
    +String ville
    +int duree
    +int capacite
    +StatutMission statut
}

class Inscription {
    +Long id
    +LocalDateTime dateInscription
    +StatutInscription statut
}

class Signalement {
    +Long id
    +String motif
    +LocalDateTime date
    +StatutSignalement statut
}

class Notification {
    +Long id
    +String titre
    +String message
    +LocalDateTime dateEnvoi
    +boolean lue
}

Utilisateur "1" -- "0..1" Association : gère
Association "1" -- "0..*" Mission : publie
Categorie "1" -- "0..*" Mission : classe
Utilisateur "1" -- "0..*" Inscription : effectue
Mission "1" -- "0..*" Inscription : reçoit
Utilisateur "1" -- "0..*" Signalement : crée
Mission "1" -- "0..*" Signalement : concerne
Utilisateur "1" -- "0..*" Notification : reçoit
```

## Valeurs possibles

| Attribut | Valeurs |
|---|---|
| Utilisateur.role | BENEVOLE, ASSOCIATION, ADMIN |
| Association.statut | EN_ATTENTE, VALIDEE, REFUSEE |
| Mission.statut | PUBLIEE, MASQUEE |
| Inscription.statut | ACCEPTEE, ANNULEE (plus tard : EN_ATTENTE, REFUSEE) |
| Signalement.statut | OUVERT, TRAITE |

## Règles de gestion

- L'e-mail d'un utilisateur est unique.
- La capacité d'une mission est supérieure ou égale à 1.
- Un bénévole a au plus une inscription active par mission.
- Places restantes = capacité - inscriptions actives (calculé, non stocké).
- Seule une association validée peut publier une mission.

## Décision : mode d'inscription

**Proposition (à valider par l'équipe) : inscription directe.**

- US30 (Must) demande que l'inscription soit enregistrée et qu'une place soit retirée immédiatement.
- La validation par l'association (US44, US45) est en Should : le champ `Inscription.statut` permettra de l'ajouter plus tard.
