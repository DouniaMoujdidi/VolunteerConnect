package ma.ensa.volunteerconnect.notification.service;

import ma.ensa.volunteerconnect.notification.repository.DecisionEmailRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.data.domain.PageRequest;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;

@Component
@EnableScheduling
@ConditionalOnProperty(name = "app.mail.enabled", havingValue = "true")
public class DecisionEmailSender {
    private static final Logger log = LoggerFactory.getLogger(DecisionEmailSender.class);
    private final DecisionEmailRepository repository;
    private final JavaMailSender mailSender;
    private final String from;

    public DecisionEmailSender(DecisionEmailRepository repository, JavaMailSender mailSender,
            @org.springframework.beans.factory.annotation.Value("${app.mail.from}") String from) {
        this.repository = repository;
        this.mailSender = mailSender;
        this.from = from;
    }

    @Scheduled(fixedDelayString = "${app.mail.poll-delay-ms:10000}")
    @Transactional
    public void sendNext() {
        var due = repository.findDue(Instant.now(), PageRequest.of(0, 1));
        if (due.isEmpty()) return;
        var email = due.get(0);
        var message = new SimpleMailMessage();
        message.setFrom(from);
        message.setTo(email.getDestinataire());
        message.setSubject(email.getSujet());
        message.setText(email.getContenu());
        try {
            mailSender.send(message);
            email.marqueEnvoye();
        } catch (MailException exception) {
            email.reporter();
            log.warn("Envoi du courrier de décision différé ({})", exception.getClass().getSimpleName());
        }
    }
}
