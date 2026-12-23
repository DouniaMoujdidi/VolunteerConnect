package ma.ensa.volunteerconnect.participation.service;

import ma.ensa.volunteerconnect.common.exception.BusinessConflictException;
import ma.ensa.volunteerconnect.common.exception.ResourceNotFoundException;
import ma.ensa.volunteerconnect.mission.entity.Mission;
import ma.ensa.volunteerconnect.mission.entity.StatutMission;
import ma.ensa.volunteerconnect.mission.repository.MissionRepository;
import ma.ensa.volunteerconnect.participation.dto.CandidatureResponse;
import ma.ensa.volunteerconnect.participation.entity.Inscription;
import ma.ensa.volunteerconnect.participation.entity.StatutInscription;
import ma.ensa.volunteerconnect.participation.repository.InscriptionRepository;
import ma.ensa.volunteerconnect.user.entity.User;
import ma.ensa.volunteerconnect.user.repository.UserRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;

@Service
public class CandidatureService {

    private final UserRepository userRepository;
    private final MissionRepository missionRepository;
    private final InscriptionRepository inscriptionRepository;

    public CandidatureService(UserRepository userRepository,
                              MissionRepository missionRepository,
                              InscriptionRepository inscriptionRepository) {
        this.userRepository = userRepository;
        this.missionRepository = missionRepository;
        this.inscriptionRepository = inscriptionRepository;
    }

    /**
     * Crée une candidature EN_ATTENTE.
     *
     * @param email     e-mail du bénévole connecté (subject du JWT)
     * @param missionId mission visée
     */
    @Transactional
    public CandidatureResponse envoyerCandidature(String email, Long missionId) {
        User benevole = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new BadCredentialsException("Identifiants invalides"));

        Mission mission = missionRepository.findById(missionId)
                .filter(m -> m.getStatut() == StatutMission.PUBLIEE)
                .orElseThrow(() -> new ResourceNotFoundException("La mission demandée est introuvable."));

        if (!mission.getDateDebut().isAfter(OffsetDateTime.now())) {
            throw new BusinessConflictException("Il n'est plus possible de candidater à cette mission.");
        }

        if (inscriptionRepository.existsByUtilisateurIdAndMissionId(benevole.getId(), missionId)) {
            throw new BusinessConflictException("Vous avez déjà candidaté à cette mission.");
        }

        // Une demande EN_ATTENTE ne consomme pas de place : on ne compte que les ACCEPTEE.
        long placesPrises = inscriptionRepository
                .countByMissionIdAndStatut(missionId, StatutInscription.ACCEPTEE);
        if (placesPrises >= mission.getCapacite()) {
            throw new BusinessConflictException("Cette mission ne dispose plus de places disponibles.");
        }

        try {
            Inscription saved = inscriptionRepository.saveAndFlush(
                    new Inscription(benevole, mission, StatutInscription.EN_ATTENTE));
            return CandidatureResponse.from(saved);
        } catch (DataIntegrityViolationException e) {
            // Filet de sécurité : deux clics simultanés -> contrainte unique en base.
            throw new BusinessConflictException("Vous avez déjà candidaté à cette mission.");
        }
    }
}
