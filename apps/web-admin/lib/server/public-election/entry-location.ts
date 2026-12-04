import { z } from "zod";
import { electionDistanceMeters, type PublicEntryLocation } from "@org/core";
import type { DB } from "../db";
import type { PublicRequestLocation } from "./request-location";
import {
  requireLocationOverrideSecret,
  issueLocationOverrideApproval,
} from "./location-override-approval";

const Input = z
  .object({
    locationOverrideSecret: z
      .string()
      .regex(/^\d{8}$/)
      .optional(),
  })
  .strict();

export async function publicEntryLocation(
  db: DB,
  browser: string,
  location: PublicRequestLocation,
  input: unknown,
): Promise<PublicEntryLocation> {
  const data = Input.parse(input);
  const sessions = (
    await db.query<{
      id: string;
      version: number;
      latitude: number;
      longitude: number;
      radius_meters: number;
    }>(
      `SELECT s.id,s.version,s.latitude,s.longitude,s.radius_meters FROM church.election_public_sessions s
     JOIN church.election_contests e ON e.id=s.election_id
     WHERE s.enabled AND e.online_voting_enabled AND e.deleted_at IS NULL AND e.status<>'archived'
       AND (NOT EXISTS(SELECT 1 FROM church.election_rounds r WHERE r.election_id=e.id)
         OR EXISTS(SELECT 1 FROM church.election_rounds r WHERE r.election_id=e.id AND (r.status='draft' OR (r.status='open' AND r.phase='online'))))
     ORDER BY s.id LIMIT 50`,
    )
  ).rows;
  if (!sessions.length)
    return {
      eligible: false,
      reason: "session_unavailable",
      message: "Hiện chưa có cuộc bầu cử trực tuyến khả dụng.",
    };
  if (data.locationOverrideSecret !== undefined) {
    await requireLocationOverrideSecret(data.locationOverrideSecret);
    return {
      eligible: true,
      message: "Đã xác nhận khu vực. Bạn có thể nhập mã OTP.",
      ...issueLocationOverrideApproval(browser, sessions),
    };
  }
  if (location.latitude === null || location.longitude === null)
    return {
      eligible: false,
      reason: "location_failed",
      message: "Chưa xác định được khu vực kết nối. Vui lòng kiểm tra lại.",
    };
  const point = { latitude: location.latitude, longitude: location.longitude };
  const eligible = sessions.some(
    (s) => electionDistanceMeters(s, point) <= s.radius_meters,
  );
  return {
    eligible,
    reason: eligible ? undefined : "location_outside",
    message: eligible
      ? "Khu vực phù hợp. Bạn có thể nhập mã OTP."
      : "Bạn đang ở ngoài khu vực bầu cử. Chưa thể nhập mã OTP.",
  };
}
