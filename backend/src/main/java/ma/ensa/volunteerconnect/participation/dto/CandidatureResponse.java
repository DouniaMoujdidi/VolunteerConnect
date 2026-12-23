package ma.ensa.volunteerconnect.participation.dto;

import ma.ensa.volunteerconnect.participation.entity.Inscription;

/** Contrat OpenAPI (CandidatureCreationResponse) : { id, missionId, statut }. */
public record CandidatureResponse(
        Long id,
        Long missionId,
        String statut
) {
    public static CandidatureResponse from(Inscription inscription) {
        return new CandidatureResponse(
                inscription.getId(),
                inscription.getMission().getId(),
                inscription.getStatut().name()
        );
    }
}
