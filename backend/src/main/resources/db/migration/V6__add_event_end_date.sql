ALTER TABLE events
ADD COLUMN end_date TIMESTAMP;

ALTER TABLE events
ADD CONSTRAINT ck_events_end_date
CHECK (end_date IS NULL OR end_date > event_date);