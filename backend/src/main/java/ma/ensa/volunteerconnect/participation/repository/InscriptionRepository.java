package ma.ensa.volunteerconnect.participation.repository;

import ma.ensa.volunteerconnect.participation.entity.Inscription;
import ma.ensa.volunteerconnect.participation.entity.StatutInscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface InscriptionRepository extends JpaRepository<Inscription, Long> {

    @Query("select i.mission.id, count(i) from Inscription i "
            + "where i.statut = :statut group by i.mission.id")
    List<Object[]> countByStatutGroupedByMission(@Param("statut") StatutInscription statut);
}
