package ma.ensa.volunteerconnect.notification.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "decision_emails")
public class DecisionEmail {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 255)
    private String destinataire;
    @Column(nullable = false, length = 200)
    private String sujet;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String contenu;
    @Column(name = "prochaine_tentative", nullable = false)
    private Instant prochaineTentative;
    @Column(name = "envoye_le")
    private Instant envoyeLe;
    private int tentatives;

    protected DecisionEmail() {}

    public DecisionEmail(String destinataire, String sujet, String contenu) {
        this.destinataire = destinataire;
        this.sujet = sujet;
        this.contenu = contenu;
        this.prochaineTentative = Instant.now();
    }

    public String getDestinataire() { return destinataire; }
    public String getSujet() { return sujet; }
    public String getContenu() { return contenu; }
    public void marqueEnvoye() { envoyeLe = Instant.now(); }
    public void reporter() {
        tentatives++;
        prochaineTentative = Instant.now().plusSeconds(Math.min(3600L, 60L * tentatives));
    }
}
