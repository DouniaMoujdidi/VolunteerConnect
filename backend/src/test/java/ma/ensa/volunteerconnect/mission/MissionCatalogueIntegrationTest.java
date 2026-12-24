package ma.ensa.volunteerconnect.mission;

import ma.ensa.volunteerconnect.association.entity.Association;
import ma.ensa.volunteerconnect.association.entity.StatutAssociation;
import ma.ensa.volunteerconnect.association.repository.AssociationRepository;
import ma.ensa.volunteerconnect.mission.entity.Categorie;
import ma.ensa.volunteerconnect.mission.entity.Mission;
import ma.ensa.volunteerconnect.mission.entity.StatutMission;
import ma.ensa.volunteerconnect.mission.repository.CategorieRepository;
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
import java.util.UUID;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class MissionCatalogueIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AssociationRepository associationRepository;

    @Autowired
    private CategorieRepository categorieRepository;

    @Autowired
    private MissionRepository missionRepository;

    @Autowired
    private InscriptionRepository inscriptionRepository;

    private Association association;
    private Categorie categorie;
    private OffsetDateTime debut;
    private OffsetDateTime fin;

    @BeforeEach
    void setUp() {
        User gestionnaire = userRepository.save(new User(
                "Gestionnaire Test",
                UUID.randomUUID() + "@example.com",
                "hash",
                Role.ASSOCIATION
        ));
        association = associationRepository.save(new Association(
                gestionnaire,
                "Green Future",
                "Association environnementale dédiée à la protection de la nature et du littoral.",
                "Rue Example",
                "Kénitra",
                "0600000000",
                null,
                "Association",
                null,
                null,
                null,
                null
        ));
        categorie = categorieRepository.save(new Categorie("Environnement", "Protection de la nature"));
        debut = OffsetDateTime.parse("2027-01-15T09:00:00+01:00");
        fin = OffsetDateTime.parse("2027-01-15T12:00:00+01:00");
    }

    private Mission creerMission(String titre, StatutMission statut, int capacite,
                                 OffsetDateTime dateDebut, OffsetDateTime dateFin) {
        return missionRepository.save(new Mission(
                association,
                categorie,
                titre,
                "Description de " + titre,
                dateDebut,
                dateFin,
                "Plage de Mehdia, Kénitra",
                capacite,
                statut
        ));
    }

    @Test
    void catalogueRenvoieUniquementLesMissionsPubliees() throws Exception {
        Mission publiee = creerMission("Nettoyage de la plage", StatutMission.PUBLIEE, 20, debut, fin);
        creerMission("Brouillon non visible", StatutMission.BROUILLON, 10, debut, fin);
        creerMission("Mission annulee", StatutMission.ANNULEE, 10, debut, fin);
        creerMission("Mission terminee", StatutMission.TERMINEE, 10, debut, fin);

        mockMvc.perform(get("/api/missions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].id").value(publiee.getId()))
                .andExpect(jsonPath("$[0].titre").value("Nettoyage de la plage"))
                .andExpect(jsonPath("$[0].description").value("Description de Nettoyage de la plage"))
                .andExpect(jsonPath("$[0].categorieId").value(categorie.getId()))
                .andExpect(jsonPath("$[0].dateDebut").value("2027-01-15T09:00:00+01:00"))
                .andExpect(jsonPath("$[0].dateFin").value("2027-01-15T12:00:00+01:00"))
                .andExpect(jsonPath("$[0].lieu").value("Plage de Mehdia, Kénitra"))
                .andExpect(jsonPath("$[0].capacite").value(20))
                .andExpect(jsonPath("$[0].dureeMinutes").value(180))
                .andExpect(jsonPath("$[0].placesRestantes").value(20))
                .andExpect(jsonPath("$[0].association.id").value(association.getId()))
                .andExpect(jsonPath("$[0].association.nom").value("Green Future"))
                .andExpect(jsonPath("$[0].association.descriptionCourte")
                        .value("Association environnementale dédiée à la protection de la nature et du littoral."));
    }

    @Test
    void catalogueVideRenvoieUneListeVide() throws Exception {
        creerMission("Brouillon uniquement", StatutMission.BROUILLON, 5, debut, fin);

        mockMvc.perform(get("/api/missions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void placesRestantesNeCompteQueLesCandidaturesAcceptees() throws Exception {
        Mission publiee = creerMission("Nettoyage de la plage", StatutMission.PUBLIEE, 20, debut, fin);
        User benevole = userRepository.save(new User(
                "Sara Exemple",
                UUID.randomUUID() + "@example.com",
                "hash",
                Role.BENEVOLE
        ));
        User autreBenevole = userRepository.save(new User(
                "Youssef Exemple",
                UUID.randomUUID() + "@example.com",
                "hash",
                Role.BENEVOLE
        ));
        inscriptionRepository.save(new Inscription(benevole, publiee, StatutInscription.ACCEPTEE));
        inscriptionRepository.save(new Inscription(autreBenevole, publiee, StatutInscription.EN_ATTENTE));

        mockMvc.perform(get("/api/missions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].placesRestantes").value(19));
    }

    @Test
    void catalogueTrieLesMissionsPublieesParDateDebut() throws Exception {
        creerMission("Mission plus tard", StatutMission.PUBLIEE, 10, debut.plusDays(3), fin.plusDays(3));
        creerMission("Mission avant", StatutMission.PUBLIEE, 10, debut, fin);

        mockMvc.perform(get("/api/missions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].titre").value("Mission avant"))
                .andExpect(jsonPath("$[1].titre").value("Mission plus tard"));
    }
}
