package ma.ensa.volunteerconnect.auth.service;

import ma.ensa.volunteerconnect.association.entity.Association;
import ma.ensa.volunteerconnect.association.entity.StatutAssociation;
import ma.ensa.volunteerconnect.association.repository.AssociationRepository;
import ma.ensa.volunteerconnect.auth.dto.AssociationRegistrationRequest;
import ma.ensa.volunteerconnect.auth.dto.CategoryOption;
import ma.ensa.volunteerconnect.auth.dto.RegistrationResponse;
import ma.ensa.volunteerconnect.auth.dto.VolunteerRegistrationRequest;
import ma.ensa.volunteerconnect.common.exception.DuplicateEmailException;
import ma.ensa.volunteerconnect.mission.entity.Categorie;
import ma.ensa.volunteerconnect.mission.repository.CategorieRepository;
import ma.ensa.volunteerconnect.user.entity.Role;
import ma.ensa.volunteerconnect.user.entity.User;
import ma.ensa.volunteerconnect.user.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;

@Service
public class RegistrationService {

    private static final int MAX_LOGO_SIZE_BYTES = 2 * 1024 * 1024;

    private final UserRepository userRepository;
    private final AssociationRepository associationRepository;
    private final CategorieRepository categorieRepository;
    private final PasswordEncoder passwordEncoder;

    public RegistrationService(
            UserRepository userRepository,
            AssociationRepository associationRepository,
            CategorieRepository categorieRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.associationRepository = associationRepository;
        this.categorieRepository = categorieRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public RegistrationResponse registerVolunteer(
            VolunteerRegistrationRequest request) {
        validatePasswordConfirmation(
                request.motDePasse(),
                request.confirmationMotDePasse()
        );
        ensureEmailIsAvailable(request.email());

        User user = new User(
                request.nom().trim(),
                normalizeEmail(request.email()),
                passwordEncoder.encode(request.motDePasse()),
                Role.BENEVOLE,
                null,
                null,
                OffsetDateTime.now()
        );
        userRepository.save(user);

        return new RegistrationResponse("Compte bénévole créé.", null);
    }

    @Transactional
    public RegistrationResponse registerAssociation(
            AssociationRegistrationRequest request,
            byte[] logo,
            String logoContentType) {
        validatePasswordConfirmation(
                request.motDePasse(),
                request.confirmationMotDePasse()
        );
        ensureEmailIsAvailable(request.emailResponsable());

        if (logo != null && logo.length > MAX_LOGO_SIZE_BYTES) {
            throw new IllegalArgumentException("Le logo ne doit pas dépasser 2 Mo.");
        }
        if (logo != null
                && !("image/png".equals(logoContentType)
                || "image/jpeg".equals(logoContentType))) {
            throw new IllegalArgumentException("Le logo doit être au format PNG ou JPEG.");
        }

        Categorie domaineAction = categorieRepository
                .findById(request.domaineActionId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Le domaine d'action sélectionné est invalide."
                ));

        User gestionnaire = new User(
                request.nomResponsable().trim(),
                normalizeEmail(request.emailResponsable()),
                passwordEncoder.encode(request.motDePasse()),
                Role.ASSOCIATION,
                request.telephoneResponsable().trim(),
                request.fonctionResponsable().trim(),
                OffsetDateTime.now()
        );
        gestionnaire = userRepository.save(gestionnaire);

        Association association = new Association(
                gestionnaire,
                request.nomAssociation().trim(),
                request.description().trim(),
                request.adresse().trim(),
                request.ville().trim(),
                request.telephoneAssociation().trim(),
                blankToNull(request.siteWeb()),
                request.statutJuridique().trim(),
                blankToNull(request.numeroEnregistrement()),
                domaineAction,
                logo,
                logoContentType
        );
        associationRepository.save(association);

        return new RegistrationResponse(
                "Votre demande a été envoyée et est en attente de validation.",
                StatutAssociation.EN_ATTENTE.name()
        );
    }

    @Transactional(readOnly = true)
    public List<CategoryOption> listCategories() {
        return categorieRepository.findAll()
                .stream()
                .sorted((first, second) -> first.getNom().compareToIgnoreCase(second.getNom()))
                .map(category -> new CategoryOption(category.getId(), category.getNom()))
                .toList();
    }

    private void ensureEmailIsAvailable(String email) {
        if (userRepository.findByEmailIgnoreCase(email.trim()).isPresent()) {
            throw new DuplicateEmailException();
        }
    }

    private void validatePasswordConfirmation(String password, String confirmation) {
        if (!password.equals(confirmation)) {
            throw new IllegalArgumentException(
                    "La confirmation du mot de passe ne correspond pas."
            );
        }
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase(java.util.Locale.ROOT);
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}


