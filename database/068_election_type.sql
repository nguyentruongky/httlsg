BEGIN;
ALTER TABLE church.election_contests
  ADD COLUMN IF NOT EXISTS type text NOT NULL DEFAULT 'church'
    CHECK (type IN ('church', 'department'));
INSERT INTO church.schema_migrations(version) VALUES(68) ON CONFLICT DO NOTHING;
COMMIT;
