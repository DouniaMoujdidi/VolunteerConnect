package ma.ensa.volunteerconnect.mission.mapper;

import ma.ensa.volunteerconnect.association.dto.AssociationPublicResponse;
import ma.ensa.volunteerconnect.association.entity.Association;
import ma.ensa.volunteerconnect.mission.dto.MissionResponse;
import ma.ensa.volunteerconnect.mission.entity.Mission;
import org.springframework.stereotype.Component;

import java.time.temporal.ChronoUnit;

@Component
public class MissionMapper {

    private static final int DESCRIPTION_COURTE_MAX = 120;

    public MissionResponse toResponse(Mission mission, int acceptedCount) {
        Association association = mission.getAssociation();

        return new MissionResponse(
                mission.getId(),
                mission.getTitre(),
                mission.getDescription(),
                mission.getCategorie().getId(),
                mission.getDateDebut(),
                mission.getDateFin(),
                mission.getLieu(),
                mission.getCapacite(),
                ChronoUnit.MINUTES.between(mission.getDateDebut(), mission.getDateFin()),
                Math.max(0, mission.getCapacite() - acceptedCount),
                new AssociationPublicResponse(
                        association.getId(),
                        association.getNom(),
                        descriptionCourte(association.getDescription())
                )
        );
    }

    private String descriptionCourte(String description) {
        if (description == null || description.isBlank()) {
            return "";
        }
        String texte = description.trim();
        if (texte.length() <= DESCRIPTION_COURTE_MAX) {
            return texte;
        }
        int coupe = texte.lastIndexOf(' ', DESCRIPTION_COURTE_MAX);
        if (coupe < DESCRIPTION_COURTE_MAX / 2) {
            coupe = DESCRIPTION_COURTE_MAX;
        }
        return texte.substring(0, coupe).trim() + "...";
    }
}
