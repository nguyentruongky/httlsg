import { createHash, timingSafeEqual } from "node:crypto";
import { electionDistanceMeters } from "@org/core";
import type { DB } from "../db";
import { HttpError } from "../http";
import { verifyPassword } from "../password";
import { publicCredentialHash } from "./credentials";
import type { PublicRequestLocation } from "./request-location";

export type IpLocationSession = {
  id: string;
  election_id: number;
  version: number;
  latitude: number;
  longitude: number;
  radius_meters: number;
};
export type LocationProof = {
  method: "ip" | "override";
  distance: number | null;
  overrideUntil: Date | null;
};

export async function resolvePublicIpLocation(
  db: DB,
  session: IpLocationSession,
  browser: string,
  location: PublicRequestLocation,
  secret?: string,
): Promise<LocationProof> {
  const browserHash = publicCredentialHash("voter", browser);
  if (secret !== undefined) {
    const configured =
      process.env.PUBLIC_ELECTION_LOCATION_OVERRIDE_SECRET_HASH;
    const valid = configured
      ? await verifyPassword(
          Buffer.from(configured, "base64").toString("utf8"),
          secret,
        )
      : timingSafeEqual(
          createHash("sha256").update(secret).digest(),
          createHash("sha256").update("03031990").digest(),
        );
    if (!valid)
      throw new HttpError(
        403,
        "Mã xác nhận không đúng.",
        "LOCATION_OVERRIDE_INVALID",
      );
    const grant = (
      await db.query<{ id: string; expires_at: Date }>(
        `INSERT INTO church.election_location_overrides(session_id,browser_hash,session_version,expires_at)
       VALUES($1,$2,$3,now()+interval '15 minutes') ON CONFLICT(session_id,browser_hash)
       DO UPDATE SET id=gen_random_uuid(),session_version=EXCLUDED.session_version,expires_at=EXCLUDED.expires_at,created_at=now() RETURNING id,expires_at`,
        [session.id, browserHash, session.version],
      )
    ).rows[0];
    await db.query(
      `INSERT INTO church.election_external_audit(source_key,election_id,event_type,payload)
       VALUES($1,$2,'location.override_approved',$3::jsonb) ON CONFLICT(source_key) DO NOTHING`,
      [
        `location.override:${grant.id}`,
        session.election_id,
        JSON.stringify({
          method: "override",
          deviceReference: createHash("sha256")
            .update(`location-override:${browserHash}`)
            .digest("hex"),
          expiresAt: grant.expires_at.toISOString(),
        }),
      ],
    );
    return {
      method: "override",
      distance: null,
      overrideUntil: grant.expires_at,
    };
  }
  const grant = (
    await db.query<{ expires_at: Date }>(
      "SELECT expires_at FROM church.election_location_overrides WHERE session_id=$1 AND browser_hash=$2 AND session_version=$3 AND expires_at>now()",
      [session.id, browserHash, session.version],
    )
  ).rows[0];
  if (grant)
    return {
      method: "override",
      distance: null,
      overrideUntil: grant.expires_at,
    };
  if (location.latitude === null || location.longitude === null)
    throw new HttpError(
      403,
      "Chưa xác định được khu vực kết nối của bạn.",
      "LOCATION_IP_UNKNOWN",
    );
  const distance = electionDistanceMeters(session, {
    latitude: location.latitude,
    longitude: location.longitude,
  });
  if (distance > session.radius_meters)
    throw new HttpError(
      403,
      "Khu vực kết nối của bạn nằm ngoài địa điểm bầu cử.",
      "LOCATION_OUTSIDE",
    );
  return { method: "ip", distance, overrideUntil: null };
}

export async function savePublicIpLocation(
  db: DB,
  session: IpLocationSession,
  admissionId: string,
  proof: LocationProof,
) {
  return (
    await db.query(
      `UPDATE church.election_public_admissions SET verified_version=$2,verified_at=now(),distance_meters=$3,
     accuracy_meters=NULL,location_method=$4,location_override_until=$5 WHERE id=$1 RETURNING *`,
      [
        admissionId,
        session.version,
        proof.distance,
        proof.method,
        proof.overrideUntil,
      ],
    )
  ).rows[0];
}
