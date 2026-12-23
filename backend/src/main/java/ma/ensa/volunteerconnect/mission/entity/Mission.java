package ma.ensa.volunteerconnect.mission.entity;

import jakarta.persistence.*;

import java.time.OffsetDateTime;

/**
 * Entité minimale de la table "missions", suffisante pour VL-30.
 * À REMPLACER / FUSIONNER avec l'entité complète de US40 (association, catégorie, lieu...).
 */
@Entity
@Table(name = "missions")
public class Mission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String titre;

    @Column(name = "date_debut", nullable = false)
    private OffsetDateTime dateDebut;

    @Column(name = "date_fin", nullable = false)
    private OffsetDateTime dateFin;

    @Column(nullable = false)
    private Integer capacite;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private StatutMission statut = StatutMission.BROUILLON;

    protected Mission() {
    }

    public Mission(String titre, OffsetDateTime dateDebut, OffsetDateTime dateFin,
                   Integer capacite, StatutMission statut) {
        this.titre = titre;
        this.dateDebut = dateDebut;
        this.dateFin = dateFin;
        this.capacite = capacite;
        this.statut = statut;
    }

    public Long getId() { return id; }
    public String getTitre() { return titre; }
    public OffsetDateTime getDateDebut() { return dateDebut; }
    public OffsetDateTime getDateFin() { return dateFin; }
    public Integer getCapacite() { return capacite; }
    public StatutMission getStatut() { return statut; }
}
