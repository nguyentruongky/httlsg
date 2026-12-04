BEGIN;

-- A separate display order preserves permanent candidate numbers and ballot IDs.
-- The default keeps existing lists in candidate-number order without updating
-- frozen nominees from elections that have already opened.
ALTER TABLE church.election_nominees
  ADD COLUMN sort_order integer NOT NULL DEFAULT 2147483647
  CHECK (sort_order >= 0);

-- Restore the candidate permissions from migration 047 on restored databases
-- whose dump omitted access-control grants; table grants cover the new column.
GRANT SELECT, INSERT, UPDATE ON church.election_nominees TO church_runtime;

INSERT INTO church.schema_migrations(version) VALUES(72) ON CONFLICT DO NOTHING;
COMMIT;
