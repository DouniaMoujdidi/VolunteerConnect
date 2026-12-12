
package ma.ensa.volunteerconnect.auth.dto;

public record LoginResponse(
        String accessToken,
        String tokenType,
        long expiresIn,
        String role,
        String nom
) {
}
