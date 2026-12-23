package ma.ensa.volunteerconnect.association.entity;

import jakarta.persistence.*;
import ma.ensa.volunteerconnect.mission.entity.Categorie;
import ma.ensa.volunteerconnect.user.entity.User;

@Entity
@Table(name = "associations")
public class Association {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "gestionnaire_id", nullable = false, unique = true)
    private User gestionnaire;

    @Column(nullable = false, length = 200)
    private String nom;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 255)
    private String adresse;

    @Column(length = 100)
    private String ville;

    @Column(length = 30)
    private String telephone;

    @Column(name = "site_web", length = 255)
    private String siteWeb;

    @Column(name = "statut_juridique", length = 100)
    private String statutJuridique;

    @Column(name = "numero_enregistrement", length = 100)
    private String numeroEnregistrement;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "domaine_action_id")
    private Categorie domaineAction;

    @Column(name = "logo", columnDefinition = "bytea")
    private byte[] logo;

    @Column(name = "logo_content_type", length = 100)
    private String logoContentType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private StatutAssociation statut = StatutAssociation.EN_ATTENTE;

    @Column(name = "motif_refus", length = 1000)
    private String motifRefus;

    public String getMotifRefus() {
        return motifRefus;
    }

    protected Association() {
    }

    public Association(User gestionnaire, String nom, String description,
                       String adresse, String ville, String telephone,
                       String siteWeb, String statutJuridique,
                       String numeroEnregistrement, Categorie domaineAction,
                       byte[] logo, String logoContentType) {
        this.gestionnaire = gestionnaire;
        this.nom = nom;
        this.description = description;
        this.adresse = adresse;
        this.ville = ville;
        this.telephone = telephone;
        this.siteWeb = siteWeb;
        this.statutJuridique = statutJuridique;
        this.numeroEnregistrement = numeroEnregistrement;
        this.domaineAction = domaineAction;
        this.logo = logo;
        this.logoContentType = logoContentType;
        this.statut = StatutAssociation.EN_ATTENTE;
    }

    public Long getId() {
        return id;
    }

    public User getGestionnaire() {
        return gestionnaire;
    }

    public String getNom() {
        return nom;
    }

    public String getDescription() {
        return description;
    }

    public String getAdresse() {
        return adresse;
    }

    public String getVille() {
        return ville;
    }

    public String getTelephone() {
        return telephone;
    }

    public String getSiteWeb() {
        return siteWeb;
    }

    public String getStatutJuridique() {
        return statutJuridique;
    }

    public String getNumeroEnregistrement() {
        return numeroEnregistrement;
    }

    public Categorie getDomaineAction() {
        return domaineAction;
    }

    public byte[] getLogo() {
        return logo;
    }

    public String getLogoContentType() {
        return logoContentType;
    }

    public StatutAssociation getStatut() {
        return statut;
    }

    public void valider() {
        changerStatut(StatutAssociation.VALIDEE);
    }

    public void refuser(String motif) {
        if (motif == null || motif.isBlank() || motif.trim().length() > 1000) {
            throw new IllegalArgumentException("Le motif de refus est obligatoire et limité à 1000 caractères.");
        }
        changerStatut(StatutAssociation.REFUSEE);
        motifRefus = motif.trim();
    }

    public void refuser() {
        changerStatut(StatutAssociation.REFUSEE);
    }

    private void changerStatut(StatutAssociation nouveauStatut) {
        if (statut != StatutAssociation.EN_ATTENTE) {
            throw new IllegalStateException("Cette demande d’association a déjà été traitée.");
        }
        statut = nouveauStatut;
    }
}
