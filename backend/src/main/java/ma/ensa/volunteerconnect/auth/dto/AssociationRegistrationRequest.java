package ma.ensa.volunteerconnect.auth.dto;

import jakarta.validation.constraints.*;

public record AssociationRegistrationRequest(
        @NotBlank(message = "Le nom de l'association est obligatoire")
        @Size(max = 200)
        String nomAssociation,

        @NotBlank(message = "La description est obligatoire")
        String description,

        @NotNull(message = "Le domaine d'action est obligatoire")
        Long domaineActionId,

        @Size(max = 255)
        String siteWeb,

        @NotBlank(message = "L'adresse du siège est obligatoire")
        @Size(max = 255)
        String adresse,

        @NotBlank(message = "La ville est obligatoire")
        @Size(max = 100)
        String ville,

        @NotBlank(message = "Le téléphone de l'association est obligatoire")
        @Size(max = 30)
        String telephoneAssociation,

        @NotBlank(message = "Le statut juridique est obligatoire")
        @Size(max = 100)
        String statutJuridique,

        @Size(max = 100)
        String numeroEnregistrement,

        @NotBlank(message = "Le nom du responsable est obligatoire")
        @Size(max = 150)
        String nomResponsable,

        @NotBlank(message = "L'e-mail du responsable est obligatoire")
        @Email(message = "L'adresse e-mail est invalide")
        @Size(max = 255)
        String emailResponsable,

        @NotBlank(message = "Le téléphone du responsable est obligatoire")
        @Size(max = 30)
        String telephoneResponsable,

        @NotBlank(message = "La fonction du responsable est obligatoire")
        @Size(max = 120)
        String fonctionResponsable,

        @NotBlank(message = "Le mot de passe est obligatoire")
        @Pattern(
                regexp = "^(?=.*[A-Za-z])(?=.*\\d).{8,}$",
                message = "Le mot de passe doit contenir au moins 8 caractères, une lettre et un chiffre"
        )
        String motDePasse,

        @NotBlank(message = "La confirmation du mot de passe est obligatoire")
        String confirmationMotDePasse,

        @AssertTrue(message = "Vous devez accepter les conditions d'utilisation et la politique de confidentialité")
        boolean conditionsAcceptees
) {
}
