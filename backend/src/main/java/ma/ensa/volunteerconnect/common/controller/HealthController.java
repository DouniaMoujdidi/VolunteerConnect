
package ma.ensa.volunteerconnect.common.controller;

/**
 * Endpoint de vérification de la disponibilité de l'API.
 * Retourne "UP" lorsque le service répond.
 */
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/health")
    public String health() {
        return "UP";
    }
}
