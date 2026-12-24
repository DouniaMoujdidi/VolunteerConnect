package ma.ensa.volunteerconnect.mission.dto;

import ma.ensa.volunteerconnect.association.dto.AssociationPublicResponse;

import java.time.OffsetDateTime;

public record MissionResponse(
        Long id,
        String titre,
        String description,
        Long categorieId,
        OffsetDateTime dateDebut,
        OffsetDateTime dateFin,
        String lieu,
        Integer capacite,
        long dureeMinutes,
        int placesRestantes,
        AssociationPublicResponse association
) {
}
