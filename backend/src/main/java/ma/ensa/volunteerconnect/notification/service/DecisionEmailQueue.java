package ma.ensa.volunteerconnect.notification.service;

import ma.ensa.volunteerconnect.association.entity.Association;
import ma.ensa.volunteerconnect.notification.entity.DecisionEmail;
import ma.ensa.volunteerconnect.notification.repository.DecisionEmailRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DecisionEmailQueue {
    private final DecisionEmailRepository repository;

    public DecisionEmailQueue(DecisionEmailRepository repository) {
        this.repository = repository;
    }

    @Transactional(propagation = Propagation.MANDATORY)
    public void enqueue(Association association, boolean validated, String reason) {
        String subject = validated
                ? "VolunteerConnect — Demande d’inscription validée"
                : "VolunteerConnect — Demande d’inscription refusée";
        String body;
        if (validated) {
            body = "Bonjour,\n\n"
                    + "Nous vous informons que la demande d’inscription de votre association "
                    + "a été validée.\n\n"
                    + "Association : " + association.getNom() + "\n"
                    + "Décision : demande validée\n\n"
                    + "Merci pour votre confiance et votre engagement auprès de VolunteerConnect.\n\n"
                    + "Cordialement,\nL’équipe VolunteerConnect";
        } else {
            body = "Bonjour,\n\n"
                    + "Après examen de votre dossier, nous vous informons que la demande "
                    + "d’inscription de votre association a été refusée.\n\n"
                    + "Association : " + association.getNom() + "\n"
                    + "Décision : demande refusée\n"
                    + "Motif du refus :\n" + reason + "\n\n"
                    + "Nous vous remercions de l’intérêt porté à VolunteerConnect.\n\n"
                    + "Cordialement,\nL’équipe VolunteerConnect";
        }
        repository.save(new DecisionEmail(association.getGestionnaire().getEmail(),
                subject, body));
    }
}
