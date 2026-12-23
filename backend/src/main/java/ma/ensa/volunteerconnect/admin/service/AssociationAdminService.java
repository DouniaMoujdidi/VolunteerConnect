package ma.ensa.volunteerconnect.admin.service;

import ma.ensa.volunteerconnect.admin.dto.AssociationAdminDto;
import ma.ensa.volunteerconnect.notification.service.DecisionEmailQueue;
import ma.ensa.volunteerconnect.association.entity.Association;
import ma.ensa.volunteerconnect.association.entity.StatutAssociation;
import ma.ensa.volunteerconnect.association.repository.AssociationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AssociationAdminService {

    private final AssociationRepository associationRepository;

    private final DecisionEmailQueue emailQueue;

    public AssociationAdminService(AssociationRepository associationRepository, DecisionEmailQueue emailQueue) {
        this.associationRepository = associationRepository;
        this.emailQueue = emailQueue;
    }

    @Transactional(readOnly = true)
    public List<AssociationAdminDto> listByStatus(StatutAssociation statut) {
        return associationRepository.findAllByStatutOrderByNomAsc(statut)
                .stream()
                .map(AssociationAdminService::toDto)
                .toList();
    }

    @Transactional
    public AssociationAdminDto validate(Long id) {
        Association association = getPendingAssociationForUpdate(id);
        association.valider();
        emailQueue.enqueue(association, true, null);
        return toDto(associationRepository.save(association));
    }

    @Transactional
    public AssociationAdminDto reject(Long id, String motif) {
        Association association = getPendingAssociationForUpdate(id);
        association.refuser(motif);
        emailQueue.enqueue(association, false, motif.trim());
        return toDto(associationRepository.save(association));
    }

    private Association getPendingAssociationForUpdate(Long id) {
        Association association = associationRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Association introuvable."));
        if (association.getStatut() != StatutAssociation.EN_ATTENTE) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cette demande d’association a déjà été traitée.");
        }
        return association;
    }

    private static AssociationAdminDto toDto(Association association) {
        var gestionnaire = association.getGestionnaire();
        return new AssociationAdminDto(
                association.getId(),
                association.getNom(),
                association.getDescription(),
                association.getAdresse(),
                association.getVille(),
                association.getTelephone(),
                association.getSiteWeb(),
                association.getStatutJuridique(),
                association.getNumeroEnregistrement(),
                association.getDomaineAction() == null ? null : association.getDomaineAction().getNom(),
                association.getLogo(),
                association.getLogoContentType(),
                association.getStatut(),
                association.getMotifRefus(),
                gestionnaire.getNom(),
                gestionnaire.getEmail(),
                gestionnaire.getTelephone(),
                gestionnaire.getFonction(),
                gestionnaire.getDateCreation()
        );
    }
}
