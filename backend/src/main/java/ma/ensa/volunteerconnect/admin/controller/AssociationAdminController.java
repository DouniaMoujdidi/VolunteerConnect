package ma.ensa.volunteerconnect.admin.controller;

import ma.ensa.volunteerconnect.admin.dto.AssociationAdminDto;
import ma.ensa.volunteerconnect.admin.dto.AssociationRejectionRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.RequestBody;
import ma.ensa.volunteerconnect.admin.service.AssociationAdminService;
import ma.ensa.volunteerconnect.association.entity.StatutAssociation;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/associations")
public class AssociationAdminController {

    private final AssociationAdminService associationAdminService;

    public AssociationAdminController(AssociationAdminService associationAdminService) {
        this.associationAdminService = associationAdminService;
    }

    @GetMapping
    public List<AssociationAdminDto> listAssociations(
            @RequestParam(defaultValue = "EN_ATTENTE") StatutAssociation statut) {
        return associationAdminService.listByStatus(statut);
    }

    @PatchMapping("/{id}/validate")
    public AssociationAdminDto validate(@PathVariable Long id) {
        return associationAdminService.validate(id);
    }

    @PatchMapping("/{id}/reject")
    public AssociationAdminDto reject(@PathVariable Long id, @Valid @RequestBody AssociationRejectionRequest request) {
        return associationAdminService.reject(id, request.motif());
    }
}
