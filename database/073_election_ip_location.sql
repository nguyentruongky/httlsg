BEGIN;
ALTER TABLE church.election_public_admissions
  ADD COLUMN location_method text CHECK(location_method IN ('ip','override')),
  ADD COLUMN location_override_until timestamptz;
CREATE TABLE church.election_location_overrides (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES church.election_public_sessions(id),
  browser_hash text NOT NULL,
  session_version integer NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY(session_id,browser_hash)
);
GRANT SELECT,INSERT,UPDATE ON church.election_location_overrides TO church_runtime;
CREATE OR REPLACE FUNCTION church.validate_public_election_vote() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE election integer; live_session integer;
BEGIN
 SELECT s.election_id,r.id INTO election,live_session
 FROM church.election_public_admissions a JOIN church.election_public_sessions s ON s.id=a.session_id
 JOIN church.election_contests e ON e.id=s.election_id JOIN church.election_rounds r ON r.election_id=e.id
 WHERE a.id=NEW.admission_id AND s.enabled AND e.online_voting_enabled AND e.status<>'archived' AND e.deleted_at IS NULL AND r.status='open' AND r.phase='online'
 AND a.joined_version=s.version AND a.verified_version=s.version AND a.verified_at>now()-interval '15 minutes'
 AND (a.location_method='ip' OR (a.location_method='override' AND a.location_override_until>now()))
 FOR SHARE OF e,s,r;
 IF election IS NULL THEN RAISE EXCEPTION 'Public voting is unavailable or location was not verified'; END IF;
 IF EXISTS(SELECT 1 FROM unnest(NEW.candidate_ids) c(id) WHERE c.id IS NULL OR NOT EXISTS(
   SELECT 1 FROM church.election_round_candidates rc WHERE rc.round_id=live_session AND rc.candidate_id=c.id))
 OR cardinality(NEW.candidate_ids)<>(SELECT count(DISTINCT id) FROM unnest(NEW.candidate_ids) c(id))
 THEN RAISE EXCEPTION 'Invalid public candidate selection'; END IF;
 NEW.candidate_ids=ARRAY(SELECT id FROM unnest(NEW.candidate_ids) c(id) ORDER BY id);
 RETURN NEW;
END $$;
INSERT INTO church.schema_migrations(version) VALUES(73) ON CONFLICT DO NOTHING;
COMMIT;
