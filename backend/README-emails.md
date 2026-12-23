# Courriels de décision des associations

Une validation ou un refus ajoute un courriel à la file en base de données dans la même transaction que la décision. Le refus exige un motif de 1 à 1 000 caractères. Le destinataire est l’adresse du responsable inscrite au dossier.

## Activation

Configurer les variables d’environnement du processus backend selon le fournisseur de messagerie.

- `MAIL_ENABLED=true`
- `MAIL_FROM` adresse expéditrice autorisée par le fournisseur
- `MAIL_HOST` hôte SMTP
- `MAIL_PORT` port SMTP, 587 par défaut
- `MAIL_USERNAME` et `MAIL_PASSWORD` identifiants du fournisseur
- `MAIL_SMTP_AUTH` et `MAIL_STARTTLS` activés par défaut

Les courriels restent en file tant que l’envoi est désactivé. Le processus vérifie la file toutes les 10 secondes et reporte les tentatives en cas d’échec. Une interruption après acceptation par le serveur SMTP peut entraîner un doublon lors de la reprise.

La migration Flyway V6 ajoute le motif et la table de file d’attente. Pour un déploiement en conteneur, transmettre ces variables au conteneur backend. Aucun envoi réel ne se produit sans configuration SMTP et activation.
