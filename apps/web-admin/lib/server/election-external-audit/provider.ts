import { z } from "zod";
import { HttpError } from "../http";

export type AuditRow = {
  id: string;
  election_id: number | null;
  event_type: string;
  occurred_at: Date;
  payload: Record<string, unknown>;
  attempts: number;
};
const settings = z.object({
  region: z.enum(["us-east-1", "eu-central-1"]),
  dataset: z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/),
  source: z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/),
});
export function auditConfig() {
  const parsed = settings.safeParse({
    region: process.env.AXIOM_AUDIT_REGION ?? "us-east-1",
    dataset: process.env.AXIOM_AUDIT_DATASET,
    source: process.env.AXIOM_AUDIT_SOURCE,
  });
  if (!parsed.success) return null;
  return {
    ...parsed.data,
    base: `https://${parsed.data.region}.aws.edge.axiom.co`,
    ingestToken: process.env.AXIOM_AUDIT_INGEST_TOKEN,
    queryToken: process.env.AXIOM_AUDIT_QUERY_TOKEN,
  };
}
export const auditUnavailable = () =>
  new HttpError(
    503,
    "Chưa thể đọc nhật ký độc lập. Kiểm tra cấu hình Axiom hoặc thử lại sau.",
    "EXTERNAL_AUDIT_UNAVAILABLE",
  );

/** Never expose provider response bodies, tokens, or arbitrary redirect destinations. */
async function axiomRequest(path: string, token: string, body: unknown) {
  const config = auditConfig();
  if (!config) throw auditUnavailable();
  const response = await fetch(`${config.base}${path}`, {
    method: "POST",
    redirect: "error",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw auditUnavailable();
  return response.json() as Promise<unknown>;
}
export async function ingestAudit(rows: AuditRow[]) {
  const config = auditConfig();
  if (!config?.ingestToken) throw auditUnavailable();
  const events = rows.map((row) => ({
    schema_version: 1,
    audit_source: config.source,
    event_id: row.id,
    election_id: row.election_id,
    event_type: row.event_type,
    occurred_at: row.occurred_at.toISOString(),
    // One JSON field preserves ballot arrays/types across provider schema inference.
    event_json: JSON.stringify({
      type: row.event_type,
      electionId: row.election_id,
      occurredAt: row.occurred_at.toISOString(),
      ...row.payload,
    }),
  }));
  const result = z
    .object({ ingested: z.number(), failed: z.number() })
    .parse(
      await axiomRequest(
        `/v1/ingest/${encodeURIComponent(config.dataset)}`,
        config.ingestToken,
        events,
      ),
    );
  // Partial success is retried as a whole batch; reconciliation deduplicates IDs.
  if (result.failed !== 0 || result.ingested !== rows.length)
    throw auditUnavailable();
}
const QueryResult = z.object({
  status: z.object({ isPartial: z.boolean() }),
  tables: z.array(
    z.object({
      fields: z.array(z.object({ name: z.string() })),
      columns: z.array(z.array(z.unknown())),
    }),
  ),
});
/** Keyset pagination over distinct IDs, preserving conflicting retry payloads. */
export async function readExternalBallots(electionId: number) {
  const config = auditConfig();
  if (!config?.queryToken) throw auditUnavailable();
  const events: { id: string; records: string[] }[] = [];
  let cursor = "";
  const deadline = Date.now() + 25000;
  for (let page = 0; page < 20; page++) {
    if (Date.now() >= deadline) throw auditUnavailable();
    const apl = `['${config.dataset}'] | where audit_source == ${JSON.stringify(config.source)} and election_id == ${electionId} and event_type in ('ballot.accepted', 'ballot.voided') and event_id > ${JSON.stringify(cursor)} | summarize records=make_set(event_json, 3) by event_id | order by event_id asc | limit 1000`;
    const result = QueryResult.parse(
      await axiomRequest("/v1/query/_apl?format=tabular", config.queryToken, {
        apl,
        startTime: "1970-01-01T00:00:00Z",
        endTime: new Date().toISOString(),
      }),
    );
    if (result.status.isPartial || result.tables.length > 1)
      throw auditUnavailable();
    const table = result.tables[0];
    if (!table) return events;
    const idColumn = table.fields.findIndex((f) => f.name === "event_id");
    const recordColumn = table.fields.findIndex((f) => f.name === "records");
    if (idColumn < 0 || recordColumn < 0) throw auditUnavailable();
    const ids = z.array(z.uuid()).parse(table.columns[idColumn]);
    const records = z
      .array(z.array(z.string()).min(1).max(3))
      .parse(table.columns[recordColumn]);
    if (ids.length !== records.length) throw auditUnavailable();
    for (let i = 0; i < ids.length; i++) {
      if (ids[i] <= cursor) throw auditUnavailable();
      events.push({ id: ids[i], records: records[i] });
      cursor = ids[i];
    }
    if (ids.length < 1000) return events;
  }
  // Never label a truncated export as reconciled.
  throw auditUnavailable();
}
