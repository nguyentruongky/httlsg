import { createHash } from "node:crypto";
import { pool } from "../db";
import { HttpError } from "../http";
import { addTiming } from "../performance";

const hash = (value: string) =>
  createHash("sha256").update(value).digest("hex");

/** Independent browser quotas and sharded network ceilings for shared Wi-Fi.
 * Network counters commit before domain work and never hold a ballot lock.
 */
export async function limitPublicElectionRequest(
  browserHash: string,
  ip: string,
  action: "join" | "connection" | "write" | "override",
) {
  const shard = parseInt(browserHash.slice(0, 8), 16) % 16;
  const limits = [
    {
      key: `public-election-v2:${action}:browser:${browserHash}`,
      maximum: action === "override" ? 5 : action === "join" ? 30 : 120,
      seconds: action === "override" ? 900 : 60,
    },
    {
      key: `public-election-v2:${action}:network:${ip}:${action === "override" ? "all" : shard}`,
      maximum:
        action === "override" ? 30 : action === "connection" ? 2250 : 750,
      seconds: 900,
    },
  ];
  // A single autocommit statement, with deterministic row order across requests.
  const started = performance.now();
  const { rows } = await pool()
    .query<{ attempts: number; maximum: number; retry_after: number }>(
      `WITH settings AS MATERIALIZED (
        SELECT set_config('lock_timeout','1500ms',true)
      ), limits AS (
        SELECT * FROM unnest($1::text[],$2::int[],$3::int[])
          AS x(key_hash,maximum,seconds)
      ), updated AS (
        INSERT INTO church.login_limits(key_hash,attempts,window_start)
        SELECT key_hash,1,clock_timestamp() FROM limits CROSS JOIN settings ORDER BY key_hash
        ON CONFLICT(key_hash) DO UPDATE SET
          attempts=CASE WHEN church.login_limits.window_start<=EXCLUDED.window_start-make_interval(secs => (SELECT seconds FROM limits WHERE key_hash=EXCLUDED.key_hash))
            THEN 1 ELSE church.login_limits.attempts+1 END,
          window_start=CASE WHEN church.login_limits.window_start<=EXCLUDED.window_start-make_interval(secs => (SELECT seconds FROM limits WHERE key_hash=EXCLUDED.key_hash))
            THEN EXCLUDED.window_start ELSE church.login_limits.window_start END
        RETURNING key_hash,attempts,window_start
      ) SELECT u.attempts,l.maximum,
        greatest(1,ceil(extract(epoch FROM u.window_start+make_interval(secs => l.seconds)-clock_timestamp())))::int retry_after
        FROM updated u JOIN limits l USING(key_hash)`,
      [
        limits.map((l) => hash(l.key)),
        limits.map((l) => l.maximum),
        limits.map((l) => l.seconds),
      ],
    )
    .finally(() => addTiming("sql", performance.now() - started));
  const exceeded = rows.filter((row) => row.attempts > row.maximum);
  if (exceeded.length)
    throw new HttpError(
      429,
      "Có quá nhiều yêu cầu. Vui lòng đợi một lát rồi thử lại.",
      "PUBLIC_RATE_LIMITED",
      {
        retryAfterSeconds: Math.max(...exceeded.map((row) => row.retry_after)),
      },
    );
}
