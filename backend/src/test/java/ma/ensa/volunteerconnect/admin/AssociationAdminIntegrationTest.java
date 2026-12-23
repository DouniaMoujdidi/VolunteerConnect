package ma.ensa.volunteerconnect.admin;

import ma.ensa.volunteerconnect.association.entity.Association;
import ma.ensa.volunteerconnect.association.entity.StatutAssociation;
import ma.ensa.volunteerconnect.association.repository.AssociationRepository;
import ma.ensa.volunteerconnect.auth.service.JwtService;
import ma.ensa.volunteerconnect.notification.repository.DecisionEmailRepository;
import ma.ensa.volunteerconnect.user.entity.Role;
import ma.ensa.volunteerconnect.user.entity.User;
import ma.ensa.volunteerconnect.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AssociationAdminIntegrationTest {

    @Autowired
    private DecisionEmailRepository decisionEmailRepository;

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private AssociationRepository associationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @BeforeEach
    void cleanDatabase() {
        decisionEmailRepository.deleteAll();
        associationRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    void adminListsPendingAssociationsWithRegistrationDetailsOnly() throws Exception {
        createAssociation("Association en attente", StatutAssociation.EN_ATTENTE);
        createAssociation("Association validée", StatutAssociation.VALIDEE);

        mockMvc.perform(get("/api/admin/associations")
                        .header("Authorization", bearer(Role.ADMIN)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].nom").value("Association en attente"))
                .andExpect(jsonPath("$[0].statut").value("EN_ATTENTE"))
                .andExpect(jsonPath("$[0].responsableNom").value("Responsable Association en attente"))
                .andExpect(jsonPath("$[0].responsableEmail").value("association-en-attente@example.com"))
                .andExpect(jsonPath("$[1]").doesNotExist());
    }

    @Test
    void adminValidationPersistsAndCannotBeRepeated() throws Exception {
        Association association = createAssociation("Association à valider", StatutAssociation.EN_ATTENTE);

        mockMvc.perform(patch("/api/admin/associations/{id}/validate", association.getId())
                        .header("Authorization", bearer(Role.ADMIN)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.statut").value("VALIDEE"));

        org.junit.jupiter.api.Assertions.assertEquals(
                StatutAssociation.VALIDEE,
                associationRepository.findById(association.getId()).orElseThrow().getStatut()
        );

        org.junit.jupiter.api.Assertions.assertEquals(1, decisionEmailRepository.count());

        mockMvc.perform(patch("/api/admin/associations/{id}/validate", association.getId())
                        .header("Authorization", bearer(Role.ADMIN)))
                .andExpect(status().isConflict());
    }

    @Test
    void adminRejectionPersistsAndCannotBeRepeated() throws Exception {
        Association association = createAssociation("Association à refuser", StatutAssociation.EN_ATTENTE);

        mockMvc.perform(patch("/api/admin/associations/{id}/reject", association.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"motif\":\"Dossier incomplet\"}")
                        .header("Authorization", bearer(Role.ADMIN)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.statut").value("REFUSEE"))
                .andExpect(jsonPath("$.motifRefus").value("Dossier incomplet"));

        org.junit.jupiter.api.Assertions.assertEquals(
                StatutAssociation.REFUSEE,
                associationRepository.findById(association.getId()).orElseThrow().getStatut()
        );

        var emails = decisionEmailRepository.findAll();
        org.junit.jupiter.api.Assertions.assertEquals(1, emails.size());
        org.junit.jupiter.api.Assertions.assertTrue(emails.get(0).getContenu().contains("Dossier incomplet"));

        mockMvc.perform(patch("/api/admin/associations/{id}/reject", association.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"motif\":\"Dossier incomplet\"}")
                        .header("Authorization", bearer(Role.ADMIN)))
                .andExpect(status().isConflict());
    }

    @Test
    void rejectionRequiresNonBlankReason() throws Exception {
        Association association = createAssociation("Association motif", StatutAssociation.EN_ATTENTE);
        mockMvc.perform(patch("/api/admin/associations/{id}/reject", association.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"motif\":\"   \"}")
                        .header("Authorization", bearer(Role.ADMIN)))
                .andExpect(status().isBadRequest());
        org.junit.jupiter.api.Assertions.assertEquals(StatutAssociation.EN_ATTENTE,
                associationRepository.findById(association.getId()).orElseThrow().getStatut());
    }

    @Test
    void missingAssociationReturnsNotFound() throws Exception {
        mockMvc.perform(patch("/api/admin/associations/{id}/validate", 999999L)
                        .header("Authorization", bearer(Role.ADMIN)))
                .andExpect(status().isNotFound());
    }

    @Test
    void adminOperationsRequireAuthenticationAndAdminRole() throws Exception {
        mockMvc.perform(get("/api/admin/associations"))
                .andExpect(status().isUnauthorized());

        for (Role role : new Role[]{Role.ASSOCIATION, Role.BENEVOLE}) {
            String token = bearer(role);
            mockMvc.perform(get("/api/admin/associations")
                            .header("Authorization", token))
                    .andExpect(status().isForbidden());
            mockMvc.perform(patch("/api/admin/associations/{id}/validate", 1L)
                            .header("Authorization", token))
                    .andExpect(status().isForbidden());
            mockMvc.perform(patch("/api/admin/associations/{id}/reject", 1L)
                            .header("Authorization", token))
                    .andExpect(status().isForbidden());
        }
    }

    private Association createAssociation(String name, StatutAssociation status) {
        String email = name.toLowerCase().replace(' ', '-') + "@example.com";
        User manager = userRepository.save(new User(
                "Responsable " + name,
                email,
                passwordEncoder.encode("Test123456!"),
                Role.ASSOCIATION,
                "0600000000",
                "Présidente"
        ));
        Association association = new Association(
                manager,
                name,
                "Description de " + name,
                "10 rue de test",
                "Rabat",
                "0537000000",
                "https://example.com",
                "Association",
                "RNA-TEST",
                null,
                null,
                null
        );
        if (status == StatutAssociation.VALIDEE) {
            association.valider();
        } else if (status == StatutAssociation.REFUSEE) {
            association.refuser();
        }
        return associationRepository.save(association);
    }

    private String bearer(Role role) {
        User user = new User(
                "Utilisateur " + role,
                role.name().toLowerCase() + "-token@example.com",
                passwordEncoder.encode("Test123456!"),
                role
        );
        return "Bearer " + jwtService.generateToken(user);
    }
}
