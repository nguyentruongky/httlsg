import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { PUBLIC_LOCATION_MAX_AGE_MS } from "@org/core";
import { HttpError } from "../http";
import { verifyPassword } from "../password";
import { publicCredentialHash } from "./credentials";

const Approval = z.object({
  browserHash: z.string(),
  expiresAt: z.number().finite(),
  sessions: z
    .array(z.object({ id: z.uuid(), version: z.number().int() }))
    .max(50),
});

export async function requireLocationOverrideSecret(secret: string) {
  const configured = process.env.PUBLIC_ELECTION_LOCATION_OVERRIDE_SECRET_HASH;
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
}

export function issueLocationOverrideApproval(
  browser: string,
  sessions: Array<{ id: string; version: number }>,
) {
  const expiresAt = Date.now() + PUBLIC_LOCATION_MAX_AGE_MS;
  const payload = Buffer.from(
    JSON.stringify({
      browserHash: publicCredentialHash("voter", browser),
      expiresAt,
      sessions: sessions.map(({ id, version }) => ({ id, version })),
    }),
  ).toString("base64url");
  return {
    approval: `${payload}.${publicCredentialHash("location-entry-approval", payload)}`,
    expiresAt,
  };
}

export function requireLocationOverrideApproval(
  token: string,
  browser: string,
  session: { id: string; version: number },
) {
  const parts = token.split(".");
  const [payload, signature] = parts;
  const invalid = () =>
    new HttpError(
      403,
      "Xác nhận khu vực đã hết hạn. Vui lòng xác nhận lại.",
      "LOCATION_APPROVAL_EXPIRED",
    );
  if (
    parts.length !== 2 ||
    !payload ||
    !signature ||
    !/^[a-f0-9]{64}$/.test(signature)
  )
    throw invalid();
  const expected = publicCredentialHash("location-entry-approval", payload);
  if (
    !timingSafeEqual(
      Buffer.from(signature, "hex"),
      Buffer.from(expected, "hex"),
    )
  )
    throw invalid();
  let value: unknown;
  try {
    value = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    throw invalid();
  }
  const parsed = Approval.safeParse(value);
  if (
    !parsed.success ||
    parsed.data.expiresAt <= Date.now() ||
    parsed.data.browserHash !== publicCredentialHash("voter", browser) ||
    !parsed.data.sessions.some(
      (s) => s.id === session.id && s.version === session.version,
    )
  )
    throw invalid();
  return new Date(parsed.data.expiresAt);
}
