package ma.ensa.volunteerconnect.auth;

import com.jayway.jsonpath.JsonPath;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class LoginFlowIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtDecoder jwtDecoder;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private EntityManager entityManager;

    @Test
    void registeredVolunteerCanLoginAndReceivesValidJwt() throws Exception {
        String email = "flow-" + UUID.randomUUID() + "@example.com";
        registerVolunteer(email, "Flow Test");

        String loginBody = login(email.toUpperCase(Locale.ROOT), "Test123456!")
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("BENEVOLE"))
                .andExpect(jsonPath("$.nom").value("Flow Test"))
                .andExpect(jsonPath("$.tokenType").value("Bearer"))
                .andReturn()
                .getResponse()
                .getContentAsString();

        String token = JsonPath.read(loginBody, "$.accessToken");
        Jwt jwt = jwtDecoder.decode(token);

        assertThat(jwt.getSubject()).isEqualTo(email.toLowerCase(Locale.ROOT));
        assertThat(jwt.getClaimAsString("iss")).isEqualTo("volunteerconnect");
        assertThat(jwt.getClaimAsStringList("roles")).containsExactly("BENEVOLE");
    }

    @Test
    void inactiveAccountCannotLogin() throws Exception {
        String email = "inactif-" + UUID.randomUUID() + "@example.com";
        registerVolunteer(email, "Compte Inactif");

        jdbcTemplate.update(
                "UPDATE users SET actif = false WHERE email = ?",
                email.toLowerCase(Locale.ROOT)
        );
        entityManager.clear();

        login(email, "Test123456!")
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.detail").value("Identifiants invalides"));
    }

    private void registerVolunteer(String email, String nom) throws Exception {
        String json = """
                {
                    "nom": "%s",
                    "email": "%s",
                    "motDePasse": "Test123456!",
                    "confirmationMotDePasse": "Test123456!",
                    "conditionsAcceptees": true
                }
                """.formatted(nom, email);

        mockMvc.perform(post("/api/auth/register/volunteer")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated());
    }

    private org.springframework.test.web.servlet.ResultActions login(
            String email,
            String password) throws Exception {

        String json = """
                {
                    "email": "%s",
                    "password": "%s"
                }
                """.formatted(email, password);

        return mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json));
    }
}
