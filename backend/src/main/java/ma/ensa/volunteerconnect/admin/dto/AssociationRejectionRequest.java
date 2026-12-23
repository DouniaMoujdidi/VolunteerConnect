package ma.ensa.volunteerconnect.admin.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AssociationRejectionRequest(
        @NotBlank @Size(max = 1000) String motif
) {}
