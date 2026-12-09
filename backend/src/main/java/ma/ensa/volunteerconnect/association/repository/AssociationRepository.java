package ma.ensa.volunteerconnect.association.repository;

import ma.ensa.volunteerconnect.association.entity.Association;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AssociationRepository extends JpaRepository<Association, Long> {

    Optional<Association> findByGestionnaire_Id(Long gestionnaireId);
}
