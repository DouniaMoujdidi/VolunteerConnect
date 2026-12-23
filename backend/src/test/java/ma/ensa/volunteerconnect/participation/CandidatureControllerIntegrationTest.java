package ma.ensa.volunteerconnect.participation;

import ma.ensa.volunteerconnect.auth.service.JwtService;
import ma.ensa.volunteerconnect.mission.entity.Mission;
import ma.ensa.volunteerconnect.mission.entity.StatutMission;
import ma.ensa.volunteerconnect.mission.repository.MissionRepository;
import ma.ensa.volunteerconnect.participation.entity.Inscription;
import ma.ensa.volunteerconnect.participation.entity.StatutInscription;
import ma.ensa.volunteerconnect.participation.repository.InscriptionRepository;
import ma.ensa.volunteerconnect.user.entity.Role;
import ma.ensa.volunteerconnect.user.entity.User;
import ma.ensa.volunteerconnect.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class CandidatureControllerIntegrationTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private JwtService jwtService;
    @Autowired private UserRepository userRepository;
    @Autowired private MissionRepository missionRepository;
    @Autowired private InscriptionRepository inscriptionRepository;

    private User benevole;
    private String token;

    @BeforeEach
    void setUp() {
        benevole = userRepository.save(new User("Alice", "alice-vl30@example.com", "hash", Role.BENEVOLE));
        token = jwtService.generateToken(benevole);
    }

    private Mission mission(OffsetDateTime debut, int capacite) {
        return missionRepository.save(
                new Mission("Mission de test", debut, debut.plusHours(3), capacite, StatutMission.PUBLIEE));
    }

    private org.springframework.test.web.servlet.ResultActions postuler(Long missionId, String jwt) throws Exception {
        var request = post("/api/missions/{id}/candidatures", missionId);
        if (jwt != null) {
            request = request.header("Authorization", "Bearer " + jwt);
        }
        return mockMvc.perform(request);
    }

    @Test
    void benevoleConnecteRecoitEnAttente() throws Exception {
        Mission m = mission(OffsetDateTime.now().plusDays(3), 5);

        postuler(m.getId(), token)
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.statut").value("EN_ATTENTE"))
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.missionId").value(m.getId()))
                .andExpect(jsonPath("$.benevoleId").doesNotExist())
                .andExpect(jsonPath("$.dateCreation").doesNotExist());
    }

    @Test
    void deuxDemandesPourLaMemeMissionSontRefusees() throws Exception {
        Mission m = mission(OffsetDateTime.now().plusDays(3), 5);

        postuler(m.getId(), token).andExpect(status().isCreated());
        postuler(m.getId(), token).andExpect(status().isConflict());
    }

    @Test
    void missionPasseeRenvoie409() throws Exception {
        Mission m = mission(OffsetDateTime.now().minusDays(2), 5);

        postuler(m.getId(), token).andExpect(status().isConflict());
    }

    @Test
    void missionCompleteRenvoie409() throws Exception {
        Mission m = mission(OffsetDateTime.now().plusDays(3), 1);
        User autre = userRepository.save(new User("Bob", "bob-vl30@example.com", "hash", Role.BENEVOLE));
        inscriptionRepository.save(new Inscription(autre, m, StatutInscription.ACCEPTEE));

        postuler(m.getId(), token).andExpect(status().isConflict());
    }

    @Test
    void demandesEnAttenteNeBloquentPasLesPlaces() throws Exception {
        Mission m = mission(OffsetDateTime.now().plusDays(3), 1);
        User autre = userRepository.save(new User("Bob", "bob2-vl30@example.com", "hash", Role.BENEVOLE));
        inscriptionRepository.save(new Inscription(autre, m, StatutInscription.EN_ATTENTE));

        postuler(m.getId(), token).andExpect(status().isCreated());
    }

    @Test
    void missionInexistanteRenvoie404() throws Exception {
        postuler(999_999L, token).andExpect(status().isNotFound());
    }

    @Test
    void sansTokenRenvoie401() throws Exception {
        Mission m = mission(OffsetDateTime.now().plusDays(3), 5);

        postuler(m.getId(), null).andExpect(status().isUnauthorized());
    }

    @Test
    void uneAssociationNePeutPasPostuler() throws Exception {
        Mission m = mission(OffsetDateTime.now().plusDays(3), 5);
        User asso = userRepository.save(new User("Asso", "asso-vl30@example.com", "hash", Role.ASSOCIATION));

        postuler(m.getId(), jwtService.generateToken(asso)).andExpect(status().isForbidden());
    }
}
