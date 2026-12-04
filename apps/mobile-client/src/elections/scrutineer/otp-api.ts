import { apiRequest, ElectionOtpSchema } from "@org/core";

export function verifyScrutineerOtp(
  roundId: number,
  raw: string,
  signal: AbortSignal,
) {
  let code = raw.trim();
  try {
    const url = new URL(code);
    code = url.searchParams.get("code") ?? url.searchParams.get("pin") ?? code;
  } catch {
    // Manually entered OTPs are already plain codes.
  }
  const parsed = ElectionOtpSchema.safeParse(code);
  if (!parsed.success)
    throw new Error(parsed.error.issues[0]?.message ?? "Mã OTP không hợp lệ.");
  return apiRequest<{ code: string }>(`/api/rounds/${roundId}/verify-otp`, {
    method: "POST",
    body: JSON.stringify({ code: parsed.data }),
    signal,
  });
}
