package ma.ensa.volunteerconnect.mission.controller;

import ma.ensa.volunteerconnect.mission.dto.MissionResponse;
import ma.ensa.volunteerconnect.mission.service.MissionCatalogueService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/missions")
public class MissionController {

    private final MissionCatalogueService missionCatalogueService;

    public MissionController(MissionCatalogueService missionCatalogueService) {
        this.missionCatalogueService = missionCatalogueService;
    }

    @GetMapping
    public List<MissionResponse> listerMissionsPubliees() {
        return missionCatalogueService.listerMissionsPubliees();
    }
}
