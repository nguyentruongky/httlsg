import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { transaction } from "../db";
import { auditConfig, ingestAudit, type AuditRow } from "./provider";

let backgroundDelivery: Promise<unknown> | undefined;
export async function deliverExternalAudit(electionId: number | null = null) {
  if (!auditConfig()?.ingestToken) return { configured: false, delivered: 0 };
  let delivered = 0;
  for (let batch = 0; batch < 3; batch++) {
    const lease = randomUUID();
    const rows = await transaction(
      async (db) =>
        (
          await db.query<AuditRow>(
            `WITH due AS (
        SELECT id FROM church.election_external_audit
        WHERE delivered_at IS NULL AND next_attempt_at<=now() AND (lease_until IS NULL OR lease_until<now())
        AND ($1::integer IS NULL OR election_id=$1 OR election_id IS NULL)
        ORDER BY next_attempt_at,created_at LIMIT 100 FOR UPDATE SKIP LOCKED
      ) UPDATE church.election_external_audit a SET lease_id=$2,lease_until=now()+interval '60 seconds',attempts=attempts+1
        FROM due WHERE a.id=due.id RETURNING a.*`,
            [electionId, lease],
          )
        ).rows,
    );
    if (!rows.length) break;
    let success = false;
    try {
      await ingestAudit(rows);
      success = true;
    } catch {
      /* Durable retry, no sensitive provider body in logs. */
    }
    await transaction((db) =>
      db.query(
        `UPDATE church.election_external_audit SET lease_id=NULL,lease_until=NULL,
        delivered_at=CASE WHEN $3 THEN clock_timestamp() ELSE NULL END,
        last_error=CASE WHEN $3 THEN NULL ELSE 'AXIOM_DELIVERY_FAILED' END,
        next_attempt_at=clock_timestamp()+make_interval(secs => least(3600, power(2,least(attempts,10))::integer*5))
        WHERE id=ANY($1::uuid[]) AND lease_id=$2`,
        [rows.map((r) => r.id), lease, success],
      ),
    );
    if (!success) break;
    delivered += rows.length;
  }
  return { configured: true, delivered };
}

/** Best effort kick, backed by the persistent queue and scheduled worker. */
export function scheduleExternalAuditDelivery() {
  if (!auditConfig()?.ingestToken) return;
  after(async () => {
    backgroundDelivery ??= deliverExternalAudit()
      .catch(() => {
        console.error(
          "Election external audit delivery deferred; durable queue retained.",
        );
      })
      .finally(() => {
        backgroundDelivery = undefined;
      });
    await backgroundDelivery;
  });
}
