package ma.ensa.volunteerconnect.auth.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record VolunteerRegistrationRequest(
        @NotBlank(message = "Le nom complet est obligatoire")
        @Size(max = 150, message = "Le nom ne peut pas dépasser 150 caractères")
        String nom,

        @NotBlank(message = "L'e-mail est obligatoire")
        @Email(message = "L'adresse e-mail est invalide")
        @Size(max = 255)
        String email,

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
