import { createHash } from "node:crypto";
import type { DB } from "../db";
import { HttpError } from "../http";

const networkKey = (ip: string | null) =>
  createHash("sha256")
    .update(`public-election-invalid-join:${ip ?? "unknown"}`)
    .digest("hex");

/** Failed guesses only: successful voters do not consume this shared quota. */
export async function requireJoinNetworkAvailable(db: DB, ip: string | null) {
  const row = (
    await db.query<{ retry_after: number }>(
      `SELECT greatest(1,ceil(extract(epoch FROM window_start+interval '1 minute'-clock_timestamp())))::int retry_after
     FROM church.login_limits WHERE key_hash=$1 AND attempts>=60 AND window_start>clock_timestamp()-interval '1 minute'`,
      [networkKey(ip)],
    )
  ).rows[0];
  if (row)
    throw new HttpError(
      429,
      "Mạng này có quá nhiều lần nhập sai mã. Vui lòng chờ một phút rồi thử lại hoặc liên hệ ban tổ chức.",
      "PUBLIC_JOIN_THROTTLED",
      { retryAfterSeconds: row.retry_after },
    );
}

export async function recordJoinNetworkFailure(db: DB, ip: string | null) {
  await db.query(
    `INSERT INTO church.login_limits(key_hash,attempts,window_start) VALUES($1,1,clock_timestamp())
     ON CONFLICT(key_hash) DO UPDATE SET
       attempts=CASE WHEN church.login_limits.window_start<=EXCLUDED.window_start-interval '1 minute' THEN 1 ELSE church.login_limits.attempts+1 END,
       window_start=CASE WHEN church.login_limits.window_start<=EXCLUDED.window_start-interval '1 minute' THEN EXCLUDED.window_start ELSE church.login_limits.window_start END`,
    [networkKey(ip)],
  );
}
