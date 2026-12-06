
package ma.ensa.volunteerconnect.auth;

import ma.ensa.volunteerconnect.auth.service.JwtService;
import ma.ensa.volunteerconnect.user.entity.Role;
import ma.ensa.volunteerconnect.user.entity.User;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Import(SecurityIntegrationTest.AdminTestController.class)
class SecurityIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void routeWithoutTokenReturns401() throws Exception {

        mockMvc.perform(get("/api/admin/security-check"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void volunteerCannotAccessAdminRoute() throws Exception {

        User benevole = new User(
                "Benevole Test",
                "benevole-test@example.com",
                passwordEncoder.encode("Test123456!"),
                Role.BENEVOLE
        );

        String token = jwtService.generateToken(benevole);

        mockMvc.perform(get("/api/admin/security-check")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminCanAccessAdminRoute() throws Exception {

        User admin = new User(
                "Admin Test",
                "admin-test@example.com",
                passwordEncoder.encode("Test123456!"),
                Role.ADMIN
        );

        String token = jwtService.generateToken(admin);

        mockMvc.perform(get("/api/admin/security-check")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk());
    }

    @Test
    void passwordIsHashedWithBCrypt() {

        String password = "Test123456!";
        String hash = passwordEncoder.encode(password);

        assertNotEquals(password, hash);
        assertTrue(passwordEncoder.matches(password, hash));
        assertFalse(passwordEncoder.matches("MauvaisMotDePasse", hash));
        assertTrue(hash.startsWith("$2"));
    }

    @RestController
    static class AdminTestController {

        @GetMapping(
                value = "/api/admin/security-check",
                produces = MediaType.TEXT_PLAIN_VALUE
        )
        String check() {
            return "OK";
        }
    }
}
