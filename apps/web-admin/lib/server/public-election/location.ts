import {
  PUBLIC_LOCATION_CHALLENGE_MS,
  type PublicLocationInput,
} from "@org/core";
import type { z } from "zod";
import type { DB } from "../db";
import { HttpError } from "../http";
import { publicNonce } from "./credentials";
import {
  resolvePublicIpLocation,
  savePublicIpLocation,
  type IpLocationSession,
} from "./ip-location";
import type { PublicRequestLocation } from "./request-location";

export async function recordPublicLocation(
  db: DB,
  session: IpLocationSession,
  admission: {
    id: string;
    location_nonce: string;
    nonce_expires_at: Date | string;
  },
  input: z.infer<typeof PublicLocationInput>,
  browser: string,
  location: PublicRequestLocation,
) {
  if (
    admission.location_nonce !== input.nonce ||
    new Date(admission.nonce_expires_at).getTime() <= Date.now()
  )
    throw new HttpError(
      409,
      "Yêu cầu xác thực vị trí đã hết hạn. Vui lòng thử lại.",
      "LOCATION_CHALLENGE_EXPIRED",
    );
  const proof = await resolvePublicIpLocation(
    db,
    session,
    browser,
    location,
    input.locationOverrideSecret,
  );
  const verified = await savePublicIpLocation(db, session, admission.id, proof);
  const result = await db.query(
    "UPDATE church.election_public_admissions SET location_nonce=$2,nonce_expires_at=$3 WHERE id=$1 RETURNING *",
    [
      verified.id,
      publicNonce(),
      new Date(Date.now() + PUBLIC_LOCATION_CHALLENGE_MS),
    ],
  );
  return result.rows[0];
}
