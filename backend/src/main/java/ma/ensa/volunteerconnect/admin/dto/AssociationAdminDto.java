package ma.ensa.volunteerconnect.admin.dto;

import ma.ensa.volunteerconnect.association.entity.StatutAssociation;

import java.time.OffsetDateTime;

public record AssociationAdminDto(
        Long id,
        String nom,
        String description,
        String adresse,
        String ville,
        String telephone,
        String siteWeb,
        String statutJuridique,
        String numeroEnregistrement,
        String domaineAction,
        byte[] logo,
        String logoContentType,
        StatutAssociation statut,
        String motifRefus,
        String responsableNom,
        String responsableEmail,
        String responsableTelephone,
        String responsableFonction,
        OffsetDateTime dateInscription
) {
}
