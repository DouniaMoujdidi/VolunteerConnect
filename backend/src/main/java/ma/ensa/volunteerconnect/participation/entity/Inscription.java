package ma.ensa.volunteerconnect.participation.entity;

import jakarta.persistence.*;
import ma.ensa.volunteerconnect.mission.entity.Mission;
import ma.ensa.volunteerconnect.user.entity.User;

import java.time.OffsetDateTime;

/** Candidature / inscription d'un bénévole à une mission (table "inscriptions"). */
@Entity
@Table(
        name = "inscriptions",
        uniqueConstraints = @UniqueConstraint(
                name = "uq_inscriptions_utilisateur_mission",
                columnNames = {"utilisateur_id", "mission_id"}
        )
)
public class Inscription {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "utilisateur_id", nullable = false)
    private User utilisateur;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "mission_id", nullable = false)
    private Mission mission;

    @Column(name = "date_inscription", nullable = false)
    private OffsetDateTime dateInscription;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private StatutInscription statut = StatutInscription.EN_ATTENTE;

    @Column(name = "date_decision")
    private OffsetDateTime dateDecision;

    protected Inscription() {
    }

    public Inscription(User utilisateur, Mission mission, StatutInscription statut) {
        this.utilisateur = utilisateur;
        this.mission = mission;
        this.statut = statut;
        this.dateInscription = OffsetDateTime.now();
    }

    public Long getId() { return id; }
    public User getUtilisateur() { return utilisateur; }
    public Mission getMission() { return mission; }
    public OffsetDateTime getDateInscription() { return dateInscription; }
    public StatutInscription getStatut() { return statut; }
    public OffsetDateTime getDateDecision() { return dateDecision; }
}
