package ma.ensa.volunteerconnect.participation.controller;

import ma.ensa.volunteerconnect.participation.dto.CandidatureResponse;
import ma.ensa.volunteerconnect.participation.service.CandidatureService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/missions")
public class CandidatureController {

    private final CandidatureService candidatureService;

    public CandidatureController(CandidatureService candidatureService) {
        this.candidatureService = candidatureService;
    }

    /**
     * Contrat OpenAPI : POST /api/missions/{missionId}/candidatures (rôle BENEVOLE).
     * Sans token : 401 (règle "anyRequest().authenticated()" existante).
     * Le bénévole vient du JWT (subject = e-mail), jamais du body.
     */
    @PostMapping("/{missionId}/candidatures")
    public ResponseEntity<CandidatureResponse> envoyer(
            @PathVariable Long missionId,
            Authentication authentication) {
        boolean estBenevole = authentication.getAuthorities().stream()
                .anyMatch(a -> "ROLE_BENEVOLE".equals(a.getAuthority()));
        if (!estBenevole) {
            throw new AccessDeniedException("Accès réservé aux bénévoles.");
        }
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(candidatureService.envoyerCandidature(authentication.getName(), missionId));
    }
}
