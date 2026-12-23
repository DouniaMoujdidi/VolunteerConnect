package ma.ensa.volunteerconnect.notification.repository;

import ma.ensa.volunteerconnect.notification.entity.DecisionEmail;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import jakarta.persistence.LockModeType;
import java.time.Instant;
import java.util.List;

public interface DecisionEmailRepository extends JpaRepository<DecisionEmail, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select e from DecisionEmail e where e.envoyeLe is null and e.prochaineTentative <= ?1 order by e.id")
    List<DecisionEmail> findDue(Instant now, Pageable pageable);
}
