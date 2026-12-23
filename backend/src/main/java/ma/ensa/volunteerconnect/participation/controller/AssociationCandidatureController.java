package ma.ensa.volunteerconnect.participation.controller;

import ma.ensa.volunteerconnect.participation.repository.AssociationCandidatureRepository;
import ma.ensa.volunteerconnect.participation.repository.AssociationCandidatureRepository.Candidature;
import ma.ensa.volunteerconnect.participation.repository.AssociationCandidatureRepository.MissionResume;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;
import java.util.Set;

@RestController
public class AssociationCandidatureController {

    private static final Set<String> STATUTS = Set.of("EN_ATTENTE", "ACCEPTEE", "REFUSEE", "ANNULEE");

    private final AssociationCandidatureRepository repository;

    public AssociationCandidatureController(AssociationCandidatureRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/api/associations/me/missions")
    public List<MissionResume> missions(Principal association) {
        return repository.findMissions(association.getName());
    }

    @GetMapping("/api/missions/{missionId}/candidatures")
    public List<Candidature> candidatures(
            @PathVariable String missionId,
            @RequestParam(required = false) String statut,
            Principal association) {
        long id = Long.parseLong(missionId);
        if (id <= 0 || (statut != null && !STATUTS.contains(statut))) {
            throw new IllegalArgumentException("Identifiant de mission ou statut invalide.");
        }
        String email = association.getName();
        boolean proprietaire = repository.isOwnedBy(id, email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mission introuvable."));
        if (!proprietaire) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cette mission appartient à une autre association.");
        }
        return repository.findCandidatures(id, email, statut);
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ProblemDetail handleMissionError(ResponseStatusException exception) {
        return exception.getBody();
    }
}
