import { z } from "zod";
import { canCheckElection, type AuthUser } from "@org/core";
import type { DB } from "./db";
import { getRound } from "./elections";
import { HttpError } from "./http";
import { publicCredentialHash } from "./public-election/credentials";

const VerifyOtpInput = z
  .object({
    code: z
      .string()
      .trim()
      .regex(/^\d{6}$/),
  })
  .strict();

export async function verifyScrutineerOtp(
  db: DB,
  actor: AuthUser,
  input: unknown,
  roundId: number,
): Promise<{ code: string }> {
  const round = await getRound(db, actor, roundId, false, false);
  if (!canCheckElection(round))
    throw new HttpError(
      409,
      "Chưa đến giai đoạn kiểm phiếu hoặc bầu cử đã đóng.",
    );
  const parsed = VerifyOtpInput.safeParse(input);
  if (!parsed.success)
    throw new HttpError(
      400,
      "Mã OTP không hợp lệ. Vui lòng nhập mã gồm 6 chữ số.",
      "OTP_INVALID",
    );
  const { code } = parsed.data;
  const {
    rows: [otp],
  } = await db.query<{
    consumed_at: Date | null;
    consumed_browser_hash: string | null;
  }>(
    `SELECT o.consumed_at,o.consumed_browser_hash
     FROM church.election_public_otps o
     JOIN church.election_public_sessions s ON s.id=o.session_id
     WHERE s.election_id=$1 AND o.pin_hash=$2`,
    [round.election_id, publicCredentialHash("pin", code)],
  );
  if (!otp) throw new HttpError(400, "Mã OTP không hợp lệ.", "OTP_INVALID");
  if (otp.consumed_at || otp.consumed_browser_hash)
    throw new HttpError(409, "Mã OTP đã được sử dụng.", "OTP_ALREADY_USED");
  return { code };
}
