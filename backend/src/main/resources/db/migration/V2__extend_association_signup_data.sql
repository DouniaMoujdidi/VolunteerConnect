-- Donnees complementaires pour l'inscription d'une association (US01).
-- Le statut reste EN_ATTENTE, deja defini dans V1.

ALTER TABLE users
    ADD COLUMN telephone VARCHAR(30),
    ADD COLUMN fonction VARCHAR(120);

ALTER TABLE associations
    ADD COLUMN ville VARCHAR(100),
    ADD COLUMN site_web VARCHAR(255),
    ADD COLUMN statut_juridique VARCHAR(100),
    ADD COLUMN numero_enregistrement VARCHAR(100),
    ADD COLUMN domaine_action_id BIGINT,
    ADD COLUMN logo BYTEA,
    ADD COLUMN logo_content_type VARCHAR(100);

ALTER TABLE associations
    ADD CONSTRAINT fk_associations_domaine_action
        FOREIGN KEY (domaine_action_id) REFERENCES categories(id);

ALTER TABLE associations
    ADD CONSTRAINT chk_associations_logo_taille
        CHECK (logo IS NULL OR octet_length(logo) <= 2097152);

ALTER TABLE associations
    ADD CONSTRAINT chk_associations_logo_type
        CHECK (
            (logo IS NULL AND logo_content_type IS NULL)
            OR
            (logo IS NOT NULL AND logo_content_type IN ('image/png', 'image/jpeg'))
        );

CREATE INDEX idx_associations_domaine_action
    ON associations(domaine_action_id);
