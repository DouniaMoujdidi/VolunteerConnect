package ma.ensa.volunteerconnect.mission.entity;

import jakarta.persistence.*;
import ma.ensa.volunteerconnect.association.entity.Association;

import java.time.OffsetDateTime;

@Entity
@Table(name = "missions")
public class Mission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "association_id", nullable = false)
    private Association association;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "categorie_id", nullable = false)
    private Categorie categorie;

    @Column(nullable = false, length = 200)
    private String titre;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "date_debut", nullable = false)
    private OffsetDateTime dateDebut;

    @Column(name = "date_fin", nullable = false)
    private OffsetDateTime dateFin;

    @Column(nullable = false, length = 255)
    private String lieu;

    @Column(nullable = false)
    private Integer capacite;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private StatutMission statut = StatutMission.BROUILLON;

    protected Mission() {
    }

    public Mission(Association association, Categorie categorie, String titre,
                   String description, OffsetDateTime dateDebut, OffsetDateTime dateFin,
                   String lieu, Integer capacite, StatutMission statut) {
        this.association = association;
        this.categorie = categorie;
        this.titre = titre;
        this.description = description;
        this.dateDebut = dateDebut;
        this.dateFin = dateFin;
        this.lieu = lieu;
        this.capacite = capacite;
        this.statut = statut;
    }

    public Long getId() {
        return id;
    }

    public Association getAssociation() {
        return association;
    }

    public Categorie getCategorie() {
        return categorie;
    }

    public String getTitre() {
        return titre;
    }

    public String getDescription() {
        return description;
    }

    public OffsetDateTime getDateDebut() {
        return dateDebut;
    }

    public OffsetDateTime getDateFin() {
        return dateFin;
    }

    public String getLieu() {
        return lieu;
    }

    public Integer getCapacite() {
        return capacite;
    }

    public StatutMission getStatut() {
        return statut;
    }
}
