package ma.ensa.volunteerconnect.mission.repository;

import ma.ensa.volunteerconnect.mission.entity.Mission;
import ma.ensa.volunteerconnect.mission.entity.StatutMission;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MissionRepository extends JpaRepository<Mission, Long> {

    @EntityGraph(attributePaths = {"association", "categorie"})
    List<Mission> findByStatutOrderByDateDebutAsc(StatutMission statut);
}
