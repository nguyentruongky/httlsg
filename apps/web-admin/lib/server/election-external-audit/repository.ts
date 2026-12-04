import {
  ExternalBallotSchema,
  type ExternalAuditStatus,
  type ExternalBallot,
} from "@org/core";
import type { DB } from "../db";
import { z } from "zod";
import { auditConfig } from "./provider";

export async function externalAuditStatus(
  db: DB,
  electionId: number,
): Promise<ExternalAuditStatus> {
  const row = (
    await db.query<{
      pending: number;
      failed: number;
      delivered: number;
      oldest: Date | null;
      latest: Date | null;
    }>(
      `SELECT count(*) FILTER(WHERE delivered_at IS NULL)::int pending,
     count(*) FILTER(WHERE delivered_at IS NULL AND last_error IS NOT NULL)::int failed,
     count(*) FILTER(WHERE delivered_at IS NOT NULL)::int delivered,
     min(created_at) FILTER(WHERE delivered_at IS NULL) oldest,max(delivered_at) latest
     FROM church.election_external_audit WHERE election_id=$1 OR election_id IS NULL`,
      [electionId],
    )
  ).rows[0];
  const config = auditConfig();
  return {
    ingestConfigured: Boolean(config?.ingestToken),
    queryConfigured: Boolean(config?.queryToken),
    pending: row.pending,
    failed: row.failed,
    delivered: row.delivered,
    oldestPendingAt: row.oldest?.toISOString() ?? null,
    lastDeliveredAt: row.latest?.toISOString() ?? null,
  };
}
export type BallotSnapshot = {
  candidateIds: number[];
  ballots: ExternalBallot[];
  closed: boolean;
  capturedAt: string;
};
export async function externalBallotSnapshot(
  db: DB,
  electionId: number,
): Promise<BallotSnapshot> {
  // One SQL snapshot across both ballot sources and lifecycle state.
  const row = (
    await db.query<{
      ballots: unknown;
      candidate_ids: unknown;
      closed: boolean;
      captured_at: Date;
    }>(
      `WITH ballots AS (
      SELECT 'paper:'||t.id::text "receiptId",'paper'::text source,t.round_id "roundId",
        t.candidate_ids "candidateIds",t.status,t.invalid_reason "invalidReason"
      FROM church.election_tickets t WHERE t.election_id=$1
      UNION ALL
      SELECT 'online:'||v.id::text,'online',r.id,v.candidate_ids,
        CASE WHEN x.vote_id IS NOT NULL THEN 'void' WHEN cardinality(v.candidate_ids)=0 THEN 'invalid' ELSE 'valid' END,
        CASE WHEN cardinality(v.candidate_ids)=0 THEN 'blank' ELSE NULL END
      FROM church.election_public_votes v JOIN church.election_public_admissions a ON a.id=v.admission_id
      JOIN church.election_public_sessions s ON s.id=a.session_id JOIN church.election_rounds r ON r.election_id=s.election_id
      LEFT JOIN church.election_public_vote_voids x ON x.vote_id=v.id WHERE s.election_id=$1
    ) SELECT COALESCE((SELECT jsonb_agg(to_jsonb(b) ORDER BY "receiptId") FROM ballots b),'[]'::jsonb) ballots,
      EXISTS(SELECT 1 FROM church.election_rounds WHERE election_id=$1)
      AND NOT EXISTS(SELECT 1 FROM church.election_rounds WHERE election_id=$1 AND status<>'closed') closed,
      COALESCE((SELECT jsonb_agg(id ORDER BY id) FROM church.election_nominees WHERE election_id=$1),'[]'::jsonb) candidate_ids,
      statement_timestamp() captured_at`,
      [electionId],
    )
  ).rows[0];
  return {
    candidateIds: z.array(z.number().int().positive()).parse(row.candidate_ids),
    ballots: z.array(ExternalBallotSchema).parse(row.ballots),
    closed: row.closed,
    capturedAt: row.captured_at.toISOString(),
  };
}
