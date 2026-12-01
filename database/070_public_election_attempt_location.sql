BEGIN;
ALTER TABLE church.election_public_join_attempts ADD COLUMN IF NOT EXISTS ip_location jsonb;
INSERT INTO church.schema_migrations(version) VALUES(70) ON CONFLICT DO NOTHING;
COMMIT;
