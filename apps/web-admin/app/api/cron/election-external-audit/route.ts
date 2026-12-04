import { timingSafeEqual } from "node:crypto";
import { json, failure } from "../../../../lib/server/http";
import { deliverExternalAudit } from "../../../../lib/server/election-external-audit/delivery";
export const runtime = "nodejs";
export const maxDuration = 60;
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return json({ message: "Chưa cấu hình bảo mật tác vụ." }, 503);
  const expected = Buffer.from(`Bearer ${secret}`);
  const supplied = Buffer.from(request.headers.get("authorization") ?? "");
  if (
    expected.length !== supplied.length ||
    !timingSafeEqual(expected, supplied)
  )
    return json({ message: "Không có quyền truy cập." }, 401);
  try {
    return json(await deliverExternalAudit());
  } catch (error) {
    return failure(error);
  }
}
