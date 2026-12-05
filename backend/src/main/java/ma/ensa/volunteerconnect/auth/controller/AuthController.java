
package ma.ensa.volunteerconnect.auth.controller;

import ma.ensa.volunteerconnect.auth.dto.LoginRequest;
import ma.ensa.volunteerconnect.auth.dto.LoginResponse;
import ma.ensa.volunteerconnect.auth.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginResponse login(
            @Valid @RequestBody LoginRequest request) {

        return authService.login(request);
    }
}
