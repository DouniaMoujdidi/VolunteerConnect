
package ma.ensa.volunteerconnect.auth.service;

import ma.ensa.volunteerconnect.auth.dto.LoginRequest;
import ma.ensa.volunteerconnect.auth.dto.LoginResponse;
import ma.ensa.volunteerconnect.user.entity.User;
import ma.ensa.volunteerconnect.user.repository.UserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final long expirationSeconds;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            @Value("${app.jwt.expiration-seconds}") long expirationSeconds) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.expirationSeconds = expirationSeconds;
    }

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {

        User user = userRepository
                .findByEmailIgnoreCase(request.email())
                .orElseThrow(() ->
                        new BadCredentialsException(
                                "Identifiants invalides"
                        )
                );

        if (!Boolean.TRUE.equals(user.getActif())
                || !passwordEncoder.matches(
                request.password(),
                user.getMotDePasseHash())) {

            throw new BadCredentialsException(
                    "Identifiants invalides"
            );
        }

        String token = jwtService.generateToken(user);

        return new LoginResponse(
                token,
                "Bearer",
                expirationSeconds,
                user.getRole().name(),
                user.getNom()
        );
    }
}
