package ma.ensa.volunteerconnect.participation;

import ma.ensa.volunteerconnect.common.exception.BusinessConflictException;
import ma.ensa.volunteerconnect.common.exception.ResourceNotFoundException;
import ma.ensa.volunteerconnect.mission.entity.Mission;
import ma.ensa.volunteerconnect.mission.entity.StatutMission;
import ma.ensa.volunteerconnect.mission.repository.MissionRepository;
import ma.ensa.volunteerconnect.participation.dto.CandidatureResponse;
import ma.ensa.volunteerconnect.participation.entity.Inscription;
import ma.ensa.volunteerconnect.participation.entity.StatutInscription;
import ma.ensa.volunteerconnect.participation.repository.InscriptionRepository;
import ma.ensa.volunteerconnect.participation.service.CandidatureService;
import ma.ensa.volunteerconnect.user.entity.Role;
import ma.ensa.volunteerconnect.user.entity.User;
import ma.ensa.volunteerconnect.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.OffsetDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CandidatureServiceTest {

    private static final String EMAIL = "benevole@example.com";

    @Mock private UserRepository userRepository;
    @Mock private MissionRepository missionRepository;
    @Mock private InscriptionRepository inscriptionRepository;

    private CandidatureService service;
    private User benevole;

    @BeforeEach
    void setUp() {
        service = new CandidatureService(userRepository, missionRepository, inscriptionRepository);
        benevole = new User("Alice", EMAIL, "hash", Role.BENEVOLE);
        ReflectionTestUtils.setField(benevole, "id", 1L);
        when(userRepository.findByEmailIgnoreCase(EMAIL)).thenReturn(Optional.of(benevole));
    }

    private Mission mission(OffsetDateTime debut, int capacite, StatutMission statut) {
        Mission m = new Mission("Mission test", debut, debut.plusHours(3), capacite, statut);
        ReflectionTestUtils.setField(m, "id", 10L);
        when(missionRepository.findById(10L)).thenReturn(Optional.of(m));
        return m;
    }

    private Mission missionFuture(int capacite) {
        return mission(OffsetDateTime.now().plusDays(5), capacite, StatutMission.PUBLIEE);
    }

    @Test
    void envoiValideCreeUneCandidatureEnAttente() {
        missionFuture(5);
        when(inscriptionRepository.existsByUtilisateurIdAndMissionId(1L, 10L)).thenReturn(false);
        when(inscriptionRepository.countByMissionIdAndStatut(10L, StatutInscription.ACCEPTEE)).thenReturn(0L);
        when(inscriptionRepository.saveAndFlush(any(Inscription.class)))
                .thenAnswer(inv -> inv.getArgument(0));

        CandidatureResponse response = service.envoyerCandidature(EMAIL, 10L);

        assertThat(response.statut()).isEqualTo("EN_ATTENTE");
        assertThat(response.missionId()).isEqualTo(10L);
        assertThat(response.benevoleId()).isEqualTo(1L);
    }

    @Test
    void missionInexistanteLeve404() {
        when(missionRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.envoyerCandidature(EMAIL, 99L))
                .isInstanceOf(ResourceNotFoundException.class);
        verify(inscriptionRepository, never()).saveAndFlush(any());
    }

    @Test
    void missionNonPublieeEstIntrouvable() {
        mission(OffsetDateTime.now().plusDays(5), 5, StatutMission.BROUILLON);

        assertThatThrownBy(() -> service.envoyerCandidature(EMAIL, 10L))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void missionPasseeEstRefusee() {
        mission(OffsetDateTime.now().minusDays(1), 5, StatutMission.PUBLIEE);

        assertThatThrownBy(() -> service.envoyerCandidature(EMAIL, 10L))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("passée");
        verify(inscriptionRepository, never()).saveAndFlush(any());
    }

    @Test
    void doublonEstRefuse() {
        missionFuture(5);
        when(inscriptionRepository.existsByUtilisateurIdAndMissionId(1L, 10L)).thenReturn(true);

        assertThatThrownBy(() -> service.envoyerCandidature(EMAIL, 10L))
                .isInstanceOf(BusinessConflictException.class)
                .hasMessageContaining("déjà");
        verify(inscriptionRepository, never()).saveAndFlush(any());
    }

    @Test
    void missionCompleteEstRefusee() {
        missionFuture(2);
        when(inscriptionRepository.existsByUtilisateurIdAndMissionId(1L, 10L)).thenReturn(false);
        when(inscriptionRepository.countByMissionIdAndStatut(10L, StatutInscription.ACCEPTEE)).thenReturn(2L);

        assertThatThrownBy(() -> service.envoyerCandidature(EMAIL, 10L))
                .isInstanceOf(BusinessConflictException.class)
                .hasMessageContaining("complète");
        verify(inscriptionRepository, never()).saveAndFlush(any());
    }

    @Test
    void uneDemandeEnAttenteNeConsommePasDePlace() {
        // capacité 2, 1 place acceptée : il reste 1 place même si 50 demandes sont en attente
        missionFuture(2);
        when(inscriptionRepository.existsByUtilisateurIdAndMissionId(1L, 10L)).thenReturn(false);
        when(inscriptionRepository.countByMissionIdAndStatut(10L, StatutInscription.ACCEPTEE)).thenReturn(1L);
        when(inscriptionRepository.saveAndFlush(any(Inscription.class)))
                .thenAnswer(inv -> inv.getArgument(0));

        assertThat(service.envoyerCandidature(EMAIL, 10L).statut()).isEqualTo("EN_ATTENTE");
        verify(inscriptionRepository, never())
                .countByMissionIdAndStatut(10L, StatutInscription.EN_ATTENTE);
    }
}
