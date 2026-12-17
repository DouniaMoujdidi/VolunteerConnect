package ma.ensa.volunteerconnect.participation.repository;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class AssociationCandidatureRepository {

    private final JdbcClient jdbc;

    public AssociationCandidatureRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    public List<MissionResume> findMissions(String email) {
        return jdbc.sql("""
                SELECT m.id, m.titre
                FROM missions m
                JOIN associations a ON a.id = m.association_id
                JOIN users gestionnaire ON gestionnaire.id = a.gestionnaire_id
                WHERE gestionnaire.email = :email
                ORDER BY m.date_debut DESC, m.id DESC
                """)
                .param("email", email)
                .query((rs, row) -> new MissionResume(rs.getString("id"), rs.getString("titre")))
                .list();
    }

    public Optional<Boolean> isOwnedBy(long missionId, String email) {
        return jdbc.sql("""
                SELECT gestionnaire.email = :email AS proprietaire
                FROM missions m
                JOIN associations a ON a.id = m.association_id
                JOIN users gestionnaire ON gestionnaire.id = a.gestionnaire_id
                WHERE m.id = :missionId
                """)
                .param("email", email)
                .param("missionId", missionId)
                .query(Boolean.class)
                .optional();
    }

    public List<Candidature> findCandidatures(long missionId, String email, String statut) {
        var query = jdbc.sql("""
                SELECT i.id, i.mission_id, i.statut, b.id AS benevole_id, b.nom, b.email
                FROM inscriptions i
                JOIN users b ON b.id = i.utilisateur_id
                JOIN missions m ON m.id = i.mission_id
                JOIN associations a ON a.id = m.association_id
                JOIN users gestionnaire ON gestionnaire.id = a.gestionnaire_id
                WHERE m.id = :missionId AND gestionnaire.email = :email
                """ + (statut == null ? "" : " AND i.statut = :statut")
                + " ORDER BY i.date_inscription DESC, i.id DESC")
                .param("missionId", missionId)
                .param("email", email);
        if (statut != null) {
            query.param("statut", statut);
        }
        return query.query((rs, row) -> new Candidature(
                rs.getString("id"), rs.getString("mission_id"), rs.getString("statut"),
                new Benevole(rs.getString("benevole_id"), rs.getString("nom"), rs.getString("email"))
        )).list();
    }

    public record MissionResume(String id, String titre) {}
    public record Candidature(String id, String missionId, String statut, Benevole benevole) {}
    public record Benevole(String id, String nom, String email) {}
}
