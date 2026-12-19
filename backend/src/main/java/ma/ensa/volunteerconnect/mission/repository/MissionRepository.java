package ma.ensa.volunteerconnect.mission.repository;

import ma.ensa.volunteerconnect.mission.entity.Mission;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MissionRepository extends JpaRepository<Mission, Long> {
}
