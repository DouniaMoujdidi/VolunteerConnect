package ma.ensa.volunteerconnect.association.repository;

import ma.ensa.volunteerconnect.association.entity.Association;
import ma.ensa.volunteerconnect.association.entity.StatutAssociation;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface AssociationRepository extends JpaRepository<Association, Long> {

    Optional<Association> findByGestionnaire_Id(Long gestionnaireId);

    @EntityGraph(attributePaths = {"gestionnaire", "domaineAction"})
    List<Association> findAllByStatutOrderByNomAsc(StatutAssociation statut);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select association from Association association where association.id = :id")
    Optional<Association> findByIdForUpdate(@Param("id") Long id);
}
