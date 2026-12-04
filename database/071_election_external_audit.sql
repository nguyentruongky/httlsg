BEGIN;
SET LOCAL lock_timeout='5s';
-- Take capture barriers before backfill; apply before the election, with writes paused.
LOCK TABLE church.election_public_admissions,church.election_public_votes,
 church.election_tickets,church.election_public_vote_voids,
 church.election_public_join_attempts,church.election_action_log IN SHARE ROW EXCLUSIVE MODE;
-- Durable event contents survive soft deletion and never depend on the provider.
CREATE TABLE church.election_external_audit (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 source_key text NOT NULL UNIQUE,
 election_id integer,
 event_type text NOT NULL,
 occurred_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 payload jsonb NOT NULL,
 created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 attempts integer NOT NULL DEFAULT 0,
 next_attempt_at timestamptz NOT NULL DEFAULT now(),
 lease_id uuid,
 lease_until timestamptz,
 delivered_at timestamptz,
 last_error text
);
CREATE INDEX election_external_audit_due ON church.election_external_audit(next_attempt_at) WHERE delivered_at IS NULL;
CREATE INDEX election_external_audit_scope ON church.election_external_audit(election_id,created_at);
GRANT SELECT,INSERT ON church.election_external_audit TO church_runtime;
GRANT UPDATE(attempts,next_attempt_at,lease_id,lease_until,delivered_at,last_error) ON church.election_external_audit TO church_runtime;

CREATE FUNCTION church.capture_election_external_audit() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE eid integer; rid integer; kind text; receipt text; data jsonb; stamp timestamptz; skey text; current_phase text;
BEGIN
 stamp=clock_timestamp();
 IF TG_TABLE_NAME='election_public_votes' THEN
   SELECT s.election_id,r.id INTO eid,rid FROM church.election_public_admissions a
    JOIN church.election_public_sessions s ON s.id=a.session_id
    JOIN church.election_rounds r ON r.election_id=s.election_id WHERE a.id=NEW.admission_id;
   kind='ballot.accepted'; receipt='online:'||NEW.id::text; stamp=NEW.submitted_at;
   data=jsonb_build_object('receiptId',receipt,'source','online','roundId',rid,'candidateIds',NEW.candidate_ids,
     'status',CASE WHEN cardinality(NEW.candidate_ids)=0 THEN 'invalid' ELSE 'valid' END,
     'invalidReason',CASE WHEN cardinality(NEW.candidate_ids)=0 THEN 'blank' ELSE NULL END);
   skey=kind||':'||receipt;
 ELSIF TG_TABLE_NAME='election_tickets' THEN
   eid=NEW.election_id; rid=NEW.round_id; receipt='paper:'||NEW.id::text;
   IF TG_OP='UPDATE' THEN
     IF NEW.status IS NOT DISTINCT FROM OLD.status THEN RETURN NEW; END IF;
     kind='ballot.voided';
     data=jsonb_build_object('receiptId',receipt,'source','paper','roundId',rid,'operatorReference',md5('audit-actor:'||NEW.voided_by::text),'reason','organizer_void');
   ELSE
     kind='ballot.accepted'; stamp=NEW.received_at;
     data=jsonb_build_object('receiptId',receipt,'source','paper','roundId',rid,'candidateIds',NEW.candidate_ids,
       'status',CASE WHEN NEW.status='void' THEN CASE WHEN NEW.invalid_reason IS NULL THEN 'valid' ELSE 'invalid' END ELSE NEW.status END,
       'invalidReason',NEW.invalid_reason);
   END IF;
   skey=kind||':'||receipt;
 ELSIF TG_TABLE_NAME='election_public_vote_voids' THEN
   SELECT s.election_id,r.id INTO eid,rid FROM church.election_public_votes v
    JOIN church.election_public_admissions a ON a.id=v.admission_id JOIN church.election_public_sessions s ON s.id=a.session_id
    JOIN church.election_rounds r ON r.election_id=s.election_id WHERE v.id=NEW.vote_id;
   kind='ballot.voided'; receipt='online:'||NEW.vote_id::text; stamp=NEW.voided_at;
   data=jsonb_build_object('receiptId',receipt,'source','online','roundId',rid,'operatorReference',md5('audit-actor:'||NEW.voided_by::text),'reason','organizer_void');
   skey=kind||':'||receipt;
 ELSIF TG_TABLE_NAME='election_public_join_attempts' THEN
   -- Unknown/failed codes cannot safely be associated with an election.
   kind='access.otp'; stamp=NEW.created_at;
   data=jsonb_build_object('deviceReference',md5('audit-device:'||NEW.browser_hash),'outcome',NEW.outcome,'reason',NEW.reason);
   skey=kind||':'||NEW.id::text;
 ELSIF TG_TABLE_NAME='election_public_admissions' THEN
   SELECT election_id INTO eid FROM church.election_public_sessions WHERE id=NEW.session_id;
   kind='access.admitted'; stamp=NEW.joined_at;
   data=jsonb_build_object('deviceReference',md5('audit-device:'||NEW.browser_hash),'outcome','accepted');
   skey=kind||':'||NEW.id::text;
 ELSIF TG_TABLE_NAME='election_action_log' THEN
   IF NEW.action NOT IN ('round_started','round_stopped','round_reopened','round_manual_checking_started','online_voting_toggled','public_session_configured','election_archived','election_deleted') THEN RETURN NEW; END IF;
   eid=NEW.election_id; stamp=NEW.created_at;
   SELECT phase INTO current_phase FROM church.election_rounds WHERE id=NEW.round_id;
   data=jsonb_build_object('action',NEW.action,'roundId',NEW.round_id,'phase',current_phase,
     'enabled',CASE WHEN jsonb_typeof(NEW.payload->'enabled')='boolean' THEN NEW.payload->'enabled' ELSE NULL END,
     'operatorReference',md5('audit-actor:'||NEW.user_id::text));
   kind='status.changed'; skey=kind||':'||NEW.id::text;
 ELSE RETURN NEW;
 END IF;
 INSERT INTO church.election_external_audit(source_key,election_id,event_type,occurred_at,payload)
 VALUES(skey,eid,kind,stamp,data) ON CONFLICT(source_key) DO NOTHING;
 IF TG_TABLE_NAME='election_tickets' AND TG_OP='INSERT' THEN
   IF NEW.status='void' THEN
     INSERT INTO church.election_external_audit(source_key,election_id,event_type,occurred_at,payload)
     VALUES('ballot.voided:'||receipt,eid,'ballot.voided',stamp,
       jsonb_build_object('receiptId',receipt,'source','paper','roundId',rid,'operatorReference',md5('audit-actor:'||NEW.voided_by::text),'reason','organizer_void'))
     ON CONFLICT(source_key) DO NOTHING;
   END IF;
 END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER external_audit_online AFTER INSERT ON church.election_public_votes FOR EACH ROW EXECUTE FUNCTION church.capture_election_external_audit();
CREATE TRIGGER external_audit_paper AFTER INSERT OR UPDATE ON church.election_tickets FOR EACH ROW EXECUTE FUNCTION church.capture_election_external_audit();
CREATE TRIGGER external_audit_void AFTER INSERT ON church.election_public_vote_voids FOR EACH ROW EXECUTE FUNCTION church.capture_election_external_audit();
CREATE TRIGGER external_audit_join AFTER INSERT ON church.election_public_join_attempts FOR EACH ROW EXECUTE FUNCTION church.capture_election_external_audit();
CREATE TRIGGER external_audit_admission AFTER INSERT ON church.election_public_admissions FOR EACH ROW EXECUTE FUNCTION church.capture_election_external_audit();
CREATE TRIGGER external_audit_status AFTER INSERT ON church.election_action_log FOR EACH ROW EXECUTE FUNCTION church.capture_election_external_audit();

-- Historical ballots are snapshots, not evidence witnessed at their original time.
INSERT INTO church.election_external_audit(source_key,election_id,event_type,occurred_at,payload)
 SELECT 'ballot.accepted:online:'||v.id,s.election_id,'ballot.accepted',v.submitted_at,
 jsonb_build_object('receiptId','online:'||v.id,'source','online','roundId',r.id,'candidateIds',v.candidate_ids,
 'status',CASE WHEN cardinality(v.candidate_ids)=0 THEN 'invalid' ELSE 'valid' END,
 'invalidReason',CASE WHEN cardinality(v.candidate_ids)=0 THEN 'blank' ELSE NULL END,'historical',true)
 FROM church.election_public_votes v JOIN church.election_public_admissions a ON a.id=v.admission_id
 JOIN church.election_public_sessions s ON s.id=a.session_id JOIN church.election_rounds r ON r.election_id=s.election_id;
INSERT INTO church.election_external_audit(source_key,election_id,event_type,occurred_at,payload)
 SELECT 'ballot.accepted:paper:'||t.id,t.election_id,'ballot.accepted',t.received_at,
 jsonb_build_object('receiptId','paper:'||t.id,'source','paper','roundId',t.round_id,'candidateIds',t.candidate_ids,
 'status',CASE WHEN t.status='void' THEN CASE WHEN t.invalid_reason IS NULL THEN 'valid' ELSE 'invalid' END ELSE t.status END,
 'invalidReason',t.invalid_reason,'historical',true) FROM church.election_tickets t;
INSERT INTO church.election_external_audit(source_key,election_id,event_type,occurred_at,payload)
 SELECT 'ballot.voided:online:'||v.id,s.election_id,'ballot.voided',x.voided_at,
 jsonb_build_object('receiptId','online:'||v.id,'source','online','roundId',r.id,'reason','organizer_void','historical',true)
 FROM church.election_public_vote_voids x JOIN church.election_public_votes v ON v.id=x.vote_id
 JOIN church.election_public_admissions a ON a.id=v.admission_id JOIN church.election_public_sessions s ON s.id=a.session_id
 JOIN church.election_rounds r ON r.election_id=s.election_id;
INSERT INTO church.election_external_audit(source_key,election_id,event_type,payload)
 SELECT 'ballot.voided:paper:'||t.id,t.election_id,'ballot.voided',
 jsonb_build_object('receiptId','paper:'||t.id,'source','paper','roundId',t.round_id,'reason','organizer_void','historical',true)
 FROM church.election_tickets t WHERE t.status='void';
INSERT INTO church.schema_migrations(version) VALUES(71) ON CONFLICT DO NOTHING;
COMMIT;
