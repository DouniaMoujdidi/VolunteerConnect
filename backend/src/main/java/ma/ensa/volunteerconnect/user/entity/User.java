package ma.ensa.volunteerconnect.user.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nom;

    @Column(nullable = false, unique = true, length = 255)
    private String email;

    @Column(name = "mot_de_passe_hash", nullable = false)
    private String motDePasseHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private Role role;

    @Column(length = 30)
    private String telephone;

    @Column(length = 120)
    private String fonction;

    @Column(name = "conditions_acceptees_le")
    private OffsetDateTime conditionsAccepteesLe;

    @Column(nullable = false)
    private Boolean actif = true;

    @Column(name = "date_creation", nullable = false)
    private OffsetDateTime dateCreation;

    protected User() {
    }

    public User(String nom, String email, String motDePasseHash, Role role) {
        this(nom, email, motDePasseHash, role, null, null, null);
    }

    public User(String nom, String email, String motDePasseHash, Role role,
                String telephone, String fonction) {
        this(nom, email, motDePasseHash, role, telephone, fonction, null);
    }

    public User(String nom, String email, String motDePasseHash, Role role,
                String telephone, String fonction,
                OffsetDateTime conditionsAccepteesLe) {
        this.nom = nom;
        this.email = email;
        this.motDePasseHash = motDePasseHash;
        this.role = role;
        this.telephone = telephone;
        this.fonction = fonction;
        this.conditionsAccepteesLe = conditionsAccepteesLe;
        this.actif = true;
        this.dateCreation = OffsetDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public String getNom() {
        return nom;
    }

    public String getEmail() {
        return email;
    }

    public String getMotDePasseHash() {
        return motDePasseHash;
    }

    public Role getRole() {
        return role;
    }

    public String getTelephone() {
        return telephone;
    }

    public String getFonction() {
        return fonction;
    }

    public OffsetDateTime getConditionsAccepteesLe() {
        return conditionsAccepteesLe;
    }

    public Boolean getActif() {
        return actif;
    }

    public OffsetDateTime getDateCreation() {
        return dateCreation;
    }
}
