-- Track consent required by the registration forms.
ALTER TABLE users
    ADD COLUMN conditions_acceptees_le TIMESTAMPTZ;
