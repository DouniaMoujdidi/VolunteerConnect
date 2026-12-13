package ma.ensa.volunteerconnect.auth.service;

import ma.ensa.volunteerconnect.auth.dto.LoginRequest;
import ma.ensa.volunteerconnect.auth.dto.LoginResponse;
import ma.ensa.volunteerconnect.user.entity.Role;
import ma.ensa.volunteerconnect.user.entity.User;
import ma.ensa.volunteerconnect.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    private static final long EXPIRATION_SECONDS = 1800L;

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthService(
                userRepository,
                passwordEncoder,
                jwtService,
                EXPIRATION_SECONDS
        );
    }

    @Test
    void loginReturnsTokenAndUserInfoForValidCredentials() {
        User user = new User(
                "Alice",
                "user@example.com",
                "hash",
                Role.BENEVOLE
        );
        LoginRequest request = new LoginRequest("User@Example.com", "Secret123");

        when(userRepository.findByEmailIgnoreCase("User@Example.com"))
                .thenReturn(Optional.of(user));
        when(passwordEncoder.matches("Secret123", "hash")).thenReturn(true);
        when(jwtService.generateToken(user)).thenReturn("jwt-token");

        LoginResponse response = authService.login(request);

        assertThat(response.accessToken()).isEqualTo("jwt-token");
        assertThat(response.tokenType()).isEqualTo("Bearer");
        assertThat(response.expiresIn()).isEqualTo(EXPIRATION_SECONDS);
        assertThat(response.role()).isEqualTo("BENEVOLE");
        assertThat(response.nom()).isEqualTo("Alice");
        verify(jwtService).generateToken(user);
    }

    @Test
    void loginThrowsWhenEmailIsUnknown() {
        LoginRequest request = new LoginRequest("inconnu@example.com", "Secret123");

        when(userRepository.findByEmailIgnoreCase("inconnu@example.com"))
                .thenReturn(Optional.empty());

        assertThatThrownBy(() -> authService.login(request))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Identifiants invalides");

        verifyNoInteractions(passwordEncoder, jwtService);
    }

    @Test
    void loginThrowsWhenPasswordDoesNotMatch() {
        User user = new User(
                "Alice",
                "user@example.com",
                "hash",
                Role.BENEVOLE
        );
        LoginRequest request = new LoginRequest("user@example.com", "MauvaisMotDePasse");

        when(userRepository.findByEmailIgnoreCase("user@example.com"))
                .thenReturn(Optional.of(user));
        when(passwordEncoder.matches("MauvaisMotDePasse", "hash")).thenReturn(false);

        assertThatThrownBy(() -> authService.login(request))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Identifiants invalides");

        verify(jwtService, never()).generateToken(any());
    }

    @Test
    void loginThrowsWhenAccountIsInactive() {
        User inactiveUser = mock(User.class);
        LoginRequest request = new LoginRequest("inactif@example.com", "Secret123");

        when(inactiveUser.getActif()).thenReturn(false);
        when(userRepository.findByEmailIgnoreCase("inactif@example.com"))
                .thenReturn(Optional.of(inactiveUser));

        assertThatThrownBy(() -> authService.login(request))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Identifiants invalides");

        verifyNoInteractions(passwordEncoder, jwtService);
    }
}
