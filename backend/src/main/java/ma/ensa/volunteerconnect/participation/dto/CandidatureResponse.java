package ma.ensa.volunteerconnect.participation.dto;

import ma.ensa.volunteerconnect.participation.entity.Inscription;

import java.time.OffsetDateTime;

/** Contrat de réponse : { id, missionId, benevoleId, statut, dateCreation }. */
public record CandidatureResponse(
        Long id,
        Long missionId,
        Long benevoleId,
        String statut,
        OffsetDateTime dateCreation
) {
    public static CandidatureResponse from(Inscription inscription) {
        return new CandidatureResponse(
                inscription.getId(),
                inscription.getMission().getId(),
                inscription.getUtilisateur().getId(),
                inscription.getStatut().name(),
                inscription.getDateInscription()
        );
    }
}
