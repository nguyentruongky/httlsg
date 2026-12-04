import {
  requireJoinNetworkAvailable,
  recordJoinNetworkFailure,
} from "./join-network";
import { ZodError } from "zod";
import type { DB } from "../db";
import { HttpError } from "../http";
import { joinPublicElection } from "./actions";
import type { PublicElectionLockStatus } from "@org/core";

import type { PublicRequestLocation } from "./request-location";

const lockError = (lockedUntil: Date | null) =>
  new HttpError(
    429,
    "Đã nhập sai OTP 3 lần. Thiết bị bị khóa tham gia trong 15 phút. Vui lòng thử lại sau.",
    "OTP_LOCKED",
    { lockedUntil: lockedUntil?.toISOString() ?? null },
  );

async function logAttempt(
  db: DB,
  browserHash: string,
  outcome: "accepted" | "invalid" | "locked" | "duplicate_device",
  reason: string,
  failures: number,
  clientIp: string | null,
  location?: PublicRequestLocation,
) {
  // Never store the submitted PIN, its hash, browser credential, or request body.
  await db.query(
    `INSERT INTO church.election_public_join_attempts(browser_hash,outcome,reason,failure_count,client_ip,ip_location)
     VALUES($1,$2,$3,$4,$5,$6::jsonb)`,
    [
      browserHash,
      outcome,
      reason,
      failures,
      clientIp,
      outcome === "accepted" || !location ? null : JSON.stringify(location),
    ],
  );
}

/** Return expected errors so the caller can commit counters/logs before responding. */
export async function attemptPublicElectionJoin(
  db: DB,
  browser: string,
  input: unknown,
  hash: string,
  clientIp: string | null,
  location?: PublicRequestLocation,
) {
  try {
    await requireJoinNetworkAvailable(db, clientIp);
  } catch (error) {
    if (!(error instanceof HttpError)) throw error;
    await logAttempt(
      db,
      hash,
      "locked",
      error.code ?? "PUBLIC_JOIN_THROTTLED",
      0,
      clientIp,
      location,
    );
    return error;
  }
  await db.query(
    "INSERT INTO church.election_public_join_guards(browser_hash) VALUES($1) ON CONFLICT DO NOTHING",
    [hash],
  );
  const guard = (
    await db.query<{
      failures: number;
      locked: boolean;
      locked_until: Date | null;
    }>(
      `SELECT failures,locked_until,COALESCE(locked_until>now(),false) AS locked
       FROM church.election_public_join_guards WHERE browser_hash=$1 FOR UPDATE`,
      [hash],
    )
  ).rows[0];
  if (guard.locked) {
    await logAttempt(
      db,
      hash,
      "locked",
      "OTP_LOCKED",
      guard.failures,
      clientIp,
      location,
    );
    return lockError(guard.locked_until);
  }
  const reset = await db.query(
    `UPDATE church.election_public_join_guards SET failures=0,locked_until=NULL,updated_at=now()
     WHERE browser_hash=$1 AND locked_until<=now()`,
    [hash],
  );
  const failures = reset.rowCount ? 0 : guard.failures;

  await db.query("SAVEPOINT public_election_join");
  let result: Awaited<ReturnType<typeof joinPublicElection>>;
  try {
    result = await joinPublicElection(
      db,
      browser,
      input,
      location ?? {
        clientIp,
        city: null,
        region: null,
        country: null,
        latitude: null,
        longitude: null,
      },
    );
  } catch (error) {
    await db.query("ROLLBACK TO SAVEPOINT public_election_join");
    await db.query("RELEASE SAVEPOINT public_election_join");
    if (error instanceof HttpError && error.code === "DEVICE_ALREADY_JOINED") {
      await logAttempt(
        db,
        hash,
        "duplicate_device",
        error.code,
        failures,
        clientIp,
        location,
      );
      return error;
    }
    const invalid =
      error instanceof ZodError ||
      (error instanceof HttpError &&
        ["SESSION_NOT_FOUND", "SESSION_CHANGED", "OTP_ALREADY_USED"].includes(
          error.code ?? "",
        ));
    if (!invalid) {
      if (
        error instanceof HttpError &&
        error.status >= 400 &&
        error.status < 500
      ) {
        // Preserve location/availability denials without counting them as wrong OTPs.
        await logAttempt(
          db,
          hash,
          "invalid",
          error.code ?? "ADMISSION_DENIED",
          failures,
          clientIp,
          location,
        );
        return error;
      }
      throw error;
    }
    await recordJoinNetworkFailure(db, clientIp);
    const updated = (
      await db.query<{ failures: number; locked_until: Date | null }>(
        `UPDATE church.election_public_join_guards
         SET failures=LEAST(3,failures+1),
             locked_until=CASE WHEN locked_until>now() THEN locked_until
               WHEN failures+1>=3 THEN now()+interval '15 minutes' ELSE NULL END,
             updated_at=now() WHERE browser_hash=$1 RETURNING failures,locked_until`,
        [hash],
      )
    ).rows[0];
    const reason =
      error instanceof HttpError ? error.code! : "INVALID_OTP_FORMAT";
    await logAttempt(
      db,
      hash,
      "invalid",
      reason,
      updated.failures,
      clientIp,
      location,
    );
    if (updated.failures >= 3) {
      return lockError(updated.locked_until);
    }
    return new HttpError(
      error instanceof HttpError ? error.status : 400,
      `Mã OTP không hợp lệ. Còn ${3 - updated.failures} lần thử trước khi thiết bị bị khóa.`,
      "INVALID_OTP",
    );
  }
  await db.query("RELEASE SAVEPOINT public_election_join");
  await db.query(
    "UPDATE church.election_public_join_guards SET failures=0,locked_until=NULL,updated_at=now() WHERE browser_hash=$1",
    [hash],
  );
  await logAttempt(db, hash, "accepted", "OTP_ACCEPTED", 0, clientIp);
  return result;
}
export async function getDeviceLockStatus(
  db: DB,
  hash: string,
): Promise<PublicElectionLockStatus> {
  const row = (
    await db.query<{
      failures: number;
      locked_until: Date | null;
      locked: boolean;
    }>(
      `SELECT failures,locked_until,COALESCE(locked_until>now(),false) AS locked
       FROM church.election_public_join_guards WHERE browser_hash=$1`,
      [hash],
    )
  ).rows[0];
  return {
    locked: row?.locked ?? false,
    lockedUntil: row?.locked ? row.locked_until!.toISOString() : null,
    expiresAt: row?.locked ? row.locked_until!.toISOString() : null,
    failures: row?.failures ?? 0,
  };
}
