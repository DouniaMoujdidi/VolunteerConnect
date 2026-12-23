package ma.ensa.volunteerconnect.participation.repository;

import ma.ensa.volunteerconnect.participation.entity.Inscription;
import ma.ensa.volunteerconnect.participation.entity.StatutInscription;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InscriptionRepository extends JpaRepository<Inscription, Long> {

    boolean existsByUtilisateurIdAndMissionId(Long utilisateurId, Long missionId);

    /** Seules les inscriptions ACCEPTEE consomment une place. */
    long countByMissionIdAndStatut(Long missionId, StatutInscription statut);
}
