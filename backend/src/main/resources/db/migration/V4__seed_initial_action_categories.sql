-- Valeurs initiales du catalogue partagé des catégories et domaines d'action.
INSERT INTO categories (nom, description) VALUES
    ('Éducation', 'Éducation, alphabétisation et accompagnement scolaire'),
    ('Santé', 'Prévention, santé et accompagnement des personnes'),
    ('Environnement', 'Protection de la nature et développement durable'),
    ('Action sociale et solidarité', 'Aide sociale, inclusion et lutte contre la précarité'),
    ('Humanitaire', 'Aide d’urgence et solidarité humanitaire'),
    ('Culture et loisirs', 'Accès à la culture, aux arts et aux loisirs'),
    ('Sport', 'Sport, activité physique et inclusion par le sport'),
    ('Protection animale', 'Protection et bien-être animal'),
    ('Développement local', 'Initiatives de proximité et développement des territoires')
ON CONFLICT (nom) DO NOTHING;
