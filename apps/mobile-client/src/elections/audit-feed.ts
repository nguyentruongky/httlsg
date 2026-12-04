import type {
  ActivityLog,
  AuditData,
  ConnectionLog,
  OtpAttemptLog,
  SubmissionLog,
} from "./audit-types";

export const AUDIT_FILTERS = [
  ["all", "Tất cả"],
  ["connections", "Kết nối"],
  ["submissions", "Gởi phiếu"],
  ["otp", "OTP không hợp lệ"],
  ["activity", "Hoạt động khác"],
] as const;
export type AuditFilter = (typeof AUDIT_FILTERS)[number][0];
export type AuditFeedEntry = { key: string; timestamp: number } & (
  | { kind: "connections"; item: ConnectionLog }
  | { kind: "submissions"; item: SubmissionLog }
  | { kind: "otp"; item: OtpAttemptLog }
  | { kind: "activity"; item: ActivityLog }
);
const timestamp = (value: string) => {
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : 0;
};
export function auditFeed(
  data: AuditData,
  filter: AuditFilter,
  invalidOnly: boolean,
): AuditFeedEntry[] {
  const entries: AuditFeedEntry[] = [
    ...data.connections.items.map((item): AuditFeedEntry => ({
      kind: "connections",
      key: `connection:${item.id}`,
      timestamp: timestamp(item.started_at),
      item,
    })),
    ...data.submissions.items.map((item): AuditFeedEntry => ({
      kind: "submissions",
      key: `submission:${item.id}`,
      timestamp: timestamp(item.submitted_at),
      item,
    })),
    ...(data.otpAttempts ?? []).map((item): AuditFeedEntry => ({
      kind: "otp",
      key: `otp:${item.id}`,
      timestamp: timestamp(item.created_at),
      item,
    })),
    ...[...data.items, ...(data.locationOverrides ?? [])].map(
      (item): AuditFeedEntry => ({
        kind: "activity",
        key: `activity:${item.id}`,
        timestamp: timestamp(item.created_at),
        item,
      }),
    ),
  ];
  return entries
    .filter(
      (entry) =>
        (filter === "all" || entry.kind === filter) &&
        (filter !== "connections" ||
          !invalidOnly ||
          (entry.kind === "connections" && entry.item.status === "invalid")),
    )
    .sort((a, b) => b.timestamp - a.timestamp || a.key.localeCompare(b.key));
}
