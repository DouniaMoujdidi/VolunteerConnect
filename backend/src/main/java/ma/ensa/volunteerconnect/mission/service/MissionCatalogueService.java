package ma.ensa.volunteerconnect.mission.service;

import ma.ensa.volunteerconnect.mission.dto.MissionResponse;
import ma.ensa.volunteerconnect.mission.entity.StatutMission;
import ma.ensa.volunteerconnect.mission.mapper.MissionMapper;
import ma.ensa.volunteerconnect.mission.repository.MissionRepository;
import ma.ensa.volunteerconnect.participation.entity.StatutInscription;
import ma.ensa.volunteerconnect.participation.repository.InscriptionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class MissionCatalogueService {

    private final MissionRepository missionRepository;
    private final InscriptionRepository inscriptionRepository;
    private final MissionMapper missionMapper;

    public MissionCatalogueService(
            MissionRepository missionRepository,
            InscriptionRepository inscriptionRepository,
            MissionMapper missionMapper) {
        this.missionRepository = missionRepository;
        this.inscriptionRepository = inscriptionRepository;
        this.missionMapper = missionMapper;
    }

    @Transactional(readOnly = true)
    public List<MissionResponse> listerMissionsPubliees() {
        Map<Long, Integer> candidaturesAcceptees = inscriptionRepository
                .countByStatutGroupedByMission(StatutInscription.ACCEPTEE)
                .stream()
                .collect(Collectors.toMap(
                        row -> (Long) row[0],
                        row -> ((Number) row[1]).intValue()
                ));

        return missionRepository.findByStatutOrderByDateDebutAsc(StatutMission.PUBLIEE)
                .stream()
                .map(mission -> missionMapper.toResponse(
                        mission,
                        candidaturesAcceptees.getOrDefault(mission.getId(), 0)
                ))
                .toList();
    }
}
