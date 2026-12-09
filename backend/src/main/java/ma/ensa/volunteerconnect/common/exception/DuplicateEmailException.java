package ma.ensa.volunteerconnect.common.exception;

public class DuplicateEmailException extends RuntimeException {

    public DuplicateEmailException() {
        super("Cette adresse e-mail est déjà utilisée.");
    }
}
