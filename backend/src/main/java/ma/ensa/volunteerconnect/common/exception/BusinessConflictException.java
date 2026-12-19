package ma.ensa.volunteerconnect.common.exception;

/** Règle métier violée entraînant un conflit (HTTP 409) : doublon, mission complète... */
public class BusinessConflictException extends RuntimeException {

    public BusinessConflictException(String message) {
        super(message);
    }
}
