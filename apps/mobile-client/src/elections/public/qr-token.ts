import { ElectionOtpSchema } from "@org/core";

export function publicQrCredential(
  value: string,
): { pin: string } | { token: string } {
  const raw = value.trim();
  const code = ElectionOtpSchema.safeParse(raw);
  if (code.success) return { pin: code.data };
  if (/^[A-Za-z0-9_-]{43}$/.test(raw)) return { token: raw };
  try {
    const url = new URL(raw, window.location.origin);
    if (
      url.origin !== window.location.origin ||
      !/^\/bau-cu\/?$/.test(url.pathname)
    )
      throw new Error();
    const pin = ElectionOtpSchema.safeParse(url.searchParams.get("code"));
    if (pin.success) return { pin: pin.data };
    const token =
      new URLSearchParams(url.hash.slice(1)).get("join") ??
      url.searchParams.get("token");
    if (token && /^[A-Za-z0-9_-]{43}$/.test(token)) return { token };
  } catch {
    /* Only this application's signed-invite format is accepted. */
  }
  throw new Error(
    "Mã QR không phải mã tham gia bầu cử hợp lệ. Vui lòng dùng QR hoặc PIN do Ban kiểm phiếu cung cấp.",
  );
}
