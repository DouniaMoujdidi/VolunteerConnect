-- Provision the first administrator from deployment configuration.
-- ADMIN_PASSWORD_HASH must be a BCrypt hash; never put a plain password here.
DO $$
DECLARE
    existing_role VARCHAR(30);
    configured_email TEXT := lower(trim('${admin_email}'));
    configured_password_hash TEXT := '${admin_password_hash}';
BEGIN
    IF configured_email = '' OR configured_password_hash = '' THEN
        RAISE EXCEPTION 'ADMIN_EMAIL and ADMIN_PASSWORD_HASH must be configured before Flyway migration V5';
    END IF;

    IF configured_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' THEN
        RAISE EXCEPTION 'ADMIN_EMAIL must be a valid email address';
    END IF;

    IF configured_password_hash !~ '^\$2[aby]\$[0-9]{2}\$[./A-Za-z0-9]{53}$' THEN
        RAISE EXCEPTION 'ADMIN_PASSWORD_HASH must be a BCrypt hash';
    END IF;

    SELECT role INTO existing_role
    FROM users
    WHERE lower(email) = configured_email;

    IF existing_role = 'ADMIN' THEN
        RETURN;
    ELSIF existing_role IS NOT NULL THEN
        RAISE EXCEPTION 'ADMIN_EMAIL is already used by a non-admin account';
    END IF;

    INSERT INTO users (nom, email, mot_de_passe_hash, role, actif, date_creation)
    VALUES ('Administrateur', configured_email, configured_password_hash, 'ADMIN', TRUE, CURRENT_TIMESTAMP);
END $$;
