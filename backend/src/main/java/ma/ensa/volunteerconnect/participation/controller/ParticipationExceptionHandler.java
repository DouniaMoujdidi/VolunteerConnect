package ma.ensa.volunteerconnect.participation.controller;

import ma.ensa.volunteerconnect.common.exception.BusinessConflictException;
import ma.ensa.volunteerconnect.common.exception.ResourceNotFoundException;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * Handler propre au module participation : évite de modifier GlobalExceptionHandler.
 * Limité au CandidatureController et prioritaire sur le handler global.
 */
@RestControllerAdvice(assignableTypes = CandidatureController.class)
@Order(Ordered.HIGHEST_PRECEDENCE)
public class ParticipationExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ProblemDetail handleNotFound(ResourceNotFoundException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        problem.setTitle("Ressource introuvable");
        return problem;
    }

    @ExceptionHandler(BusinessConflictException.class)
    public ProblemDetail handleBusinessConflict(BusinessConflictException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
        problem.setTitle("Conflit");
        return problem;
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ProblemDetail handleForbidden(AccessDeniedException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                HttpStatus.FORBIDDEN, "Vous ne disposez pas des autorisations nécessaires.");
        problem.setTitle("Accès interdit");
        return problem;
    }
}
