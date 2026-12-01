BEGIN;

ALTER TABLE church.election_public_join_attempts ADD COLUMN IF NOT EXISTS client_ip inet;

CREATE INDEX IF NOT EXISTS election_public_join_attempts_ip
  ON church.election_public_join_attempts(client_ip, created_at DESC);

GRANT SELECT,INSERT ON church.election_public_join_attempts TO church_runtime;

INSERT INTO church.schema_migrations(version) VALUES(69) ON CONFLICT DO NOTHING;

COMMIT;
