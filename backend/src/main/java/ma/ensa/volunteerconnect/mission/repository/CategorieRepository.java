package ma.ensa.volunteerconnect.mission.repository;

import ma.ensa.volunteerconnect.mission.entity.Categorie;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategorieRepository extends JpaRepository<Categorie, Long> {
}
