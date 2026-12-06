# SP01 - Décision géolocalisation (VolunteerConnect)
 
Date : 5 décembre 2026
 
## Décision proposée
 
Pour US16, calculer la distance dans PostgreSQL avec l'extension `earthdistance`, à partir de coordonnées au niveau de la ville. Aucune API de géocodage externe n'est appelée dans cette première version.
 
- **Position d'une mission :** la ville est choisie dans une table `ville` (nom, latitude, longitude).
- **Position du bénévole :** géolocalisation du navigateur si acceptée, sinon choix d'une ville.
- **Résultat :** missions dans un rayon donné, triées de la plus proche à la plus éloignée.
- **Limite acceptée :** deux missions d'une même ville ont la même distance.
 
Statut : à valider par l'équipe.
 
## Contexte et hypothèses
 
SP01 doit choisir comment calculer la distance, pour débloquer US16 « Voir des missions proches de sa localisation » (Should, sprint S4, 5 points). La durée est limitée à 1 jour.
 
Hypothèses à confirmer :
 
- Les missions ont lieu au Maroc.
- Une distance à vol d'oiseau, précise à l'échelle de la ville, suffit.
- La pile reste PostgreSQL, Flyway, Spring Boot et React.
- L'équipe ne prévoit pas de budget pour une API payante.
 
## Options comparées
 
`earthdistance` suffit au besoin et ne change ni l'image Docker ni les dépendances Java.
 
| Calcul de distance | Mise en place | Précision | Verdict |
| --- | --- | --- | --- |
| Formule de Haversine en SQL ou Java | Rien à installer, formule à écrire et tester | Terre supposée sphérique | Solution de repli |
| [earthdistance](https://www.postgresql.org/docs/18/earthdistance.html) | Une migration Flyway (extensions `cube` et `earthdistance`) | Terre supposée sphérique | **Retenue** |
| [PostGIS](https://postgis.net/docs/ST_DWithin.html) | Extension à ajouter à l'image PostgreSQL, Docker Compose et Testcontainers | Ellipsoïde par défaut en type `geography` | Surdimensionnée ici |
 
| Obtention des coordonnées | Contrainte principale | Verdict |
| --- | --- | --- |
| Table `ville` remplie par migration | Précision limitée à la ville, liste à préparer | **Retenue** |
| API publique [Nominatim](https://operations.osmfoundation.org/policies/nominatim/) | 1 requête/s au maximum pour toute l'application, autocomplétion interdite, attribution OpenStreetMap, User-Agent identifiant l'application, cache des résultats | Possible plus tard, côté backend |
| [OpenCage](https://opencagedata.com/pricing) | Essai gratuit (2 500 requêtes/jour) réservé aux tests, offre payante en production | Écartée |
| [Google Geocoding](https://developers.google.com/maps/documentation/geocoding/policies) | Coordonnées conservées 30 jours au maximum, affichage sur carte uniquement Google Maps | Écartée |
 
La politique de Nominatim doit être lue en entier avant tout usage.
 
## Mise en œuvre
 
Les extensions, la table `ville` et la logique de la requête ont été testées sur PostgreSQL 16 avec 4 villes. Salé ressort à 5,0 km de Rabat et Casablanca à 85,6 km. Le code Spring et React n'est pas testé.
 
### Migration Flyway
 
```sql
CREATE EXTENSION IF NOT EXISTS earthdistance CASCADE;
 
CREATE TABLE ville (
  id        bigserial PRIMARY KEY,
  nom       text NOT NULL,
  latitude  double precision NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180)
);
-- la table mission reçoit : ville_id bigint NOT NULL REFERENCES ville(id)
CREATE INDEX idx_mission_ville ON mission (ville_id);
```
 
### Requête (native, paramètres Spring)
 
```sql
SELECT m.id, m.titre, v.nom,
       earth_distance(ll_to_earth(:lat, :lon),
                      ll_to_earth(v.latitude, v.longitude)) / 1000 AS distance_km
FROM mission m
JOIN ville v ON v.id = m.ville_id
WHERE earth_box(ll_to_earth(:lat, :lon), :rayonKm * 1000)
        @> ll_to_earth(v.latitude, v.longitude)
  AND earth_distance(ll_to_earth(:lat, :lon),
                     ll_to_earth(v.latitude, v.longitude)) <= :rayonKm * 1000
  AND m.date_debut > now()
ORDER BY distance_km, m.date_debut, m.id
```
 
- Ajouter les filtres « publiée » et « non masquée » selon le modèle retenu en T08.
- Une requête native paginée avec Spring Data demande aussi une `countQuery`.
- Un index GiST sur `ll_to_earth(latitude, longitude)` est possible, mais peu utile pour quelques centaines de villes.
 
### API et frontend
 
- `GET /api/missions/proches?lat=…&lon=…&rayonKm=25&page=0` ; rayon par défaut proposé : 25 km.
- `GET /api/villes` alimente la liste déroulante.
- Le navigateur demande l'autorisation avant de donner la position. La [géolocalisation exige HTTPS](https://developer.mozilla.org/docs/Using_geolocation) ; prévoir HTTPS sur l'environnement de test.
- Refus ou erreur : afficher le choix d'une ville.
- La position du bénévole sert à la requête et n'est ni enregistrée ni journalisée.
 
### Données des villes
 
Source proposée : le fichier `MA.zip` de GeoNames, sous [licence CC BY 4.0](https://android.googlesource.com/platform/external/geonames/+/7a853d30915d91f323de5649b130afbd00e609de/export/dump/readme.txt) (attribution obligatoire, licence à revérifier sur le site officiel). Filtrer les lieux habités et vérifier les noms avant de générer la migration.
 
## Impacts sur le backlog
 
La ville doit être structurée avant US16 : US40 « Créer une mission » est prévue en S2, US16 en S4. Un champ « lieu » en texte libre obligerait à reprendre les missions déjà créées.
 
| Élément | Ajustement proposé |
| --- | --- |
| T08 Modèle de données | Ajouter l'entité `Ville`, liée à `Mission` |
| US40 / US41 Créer, modifier une mission | Ville choisie dans la liste, adresse précise en texte libre à côté |
| US13 Filtrer par lieu | Filtrer sur `ville_id` |
| US16 Missions proches | Critères ci-dessous |
 
Critères d'acceptation proposés pour US16 :
 
- [ ] Position autorisée : missions à venir dans le rayon, triées par distance, distance affichée
- [ ] Position refusée ou indisponible : le bénévole choisit une ville
- [ ] Rayon modifiable (10, 25, 50, 100 km)
- [ ] Aucune mission dans le rayon : message clair
 
À valider par l'équipe :
 
- [ ] Le pays et la liste des villes couvertes
- [ ] La précision au niveau ville (sinon : point choisi sur une carte, à étudier)
- [ ] La décision, à partager avant la fin de T08
 