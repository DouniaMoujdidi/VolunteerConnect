package ma.ensa.volunteerconnect.auth.controller;

import jakarta.validation.Valid;
import ma.ensa.volunteerconnect.auth.dto.AssociationRegistrationRequest;
import ma.ensa.volunteerconnect.auth.dto.CategoryOption;
import ma.ensa.volunteerconnect.auth.dto.LoginRequest;
import ma.ensa.volunteerconnect.auth.dto.LoginResponse;
import ma.ensa.volunteerconnect.auth.dto.RegistrationResponse;
import ma.ensa.volunteerconnect.auth.dto.VolunteerRegistrationRequest;
import ma.ensa.volunteerconnect.auth.service.AuthService;
import ma.ensa.volunteerconnect.auth.service.RegistrationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final RegistrationService registrationService;

    public AuthController(
            AuthService authService,
            RegistrationService registrationService) {
        this.authService = authService;
        this.registrationService = registrationService;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/register/volunteer")
    public ResponseEntity<RegistrationResponse> registerVolunteer(
            @Valid @RequestBody VolunteerRegistrationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(registrationService.registerVolunteer(request));
    }

    @PostMapping(
            value = "/register/association",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<RegistrationResponse> registerAssociation(
            @Valid @RequestPart("request") AssociationRegistrationRequest request,
            @RequestPart(value = "logo", required = false) MultipartFile logo)
            throws IOException {
        byte[] logoContent = logo == null || logo.isEmpty()
                ? null
                : logo.getBytes();
        String contentType = logo == null || logo.isEmpty()
                ? null
                : logo.getContentType();

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(registrationService.registerAssociation(
                        request,
                        logoContent,
                        contentType
                ));
    }

    @GetMapping("/categories")
    public List<CategoryOption> listCategories() {
        return registrationService.listCategories();
    }
}
