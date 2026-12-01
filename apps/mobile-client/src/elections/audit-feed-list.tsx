import { ActivityLogs, ConnectionLogs, SubmissionLogs } from "./audit-log-list";
import { OtpAttemptLogs } from "./otp-attempt-logs";
import { AUDIT_FILTERS, type AuditFeedEntry } from "./audit-feed";

export function AuditFeedList({ entries }: { entries: AuditFeedEntry[] }) {
  return (
    <div>
      {entries.map((entry) => (
        <article
          key={entry.key}
          className="border-b border-[#e6e4dd] last:border-0"
        >
          <p className="px-4 pt-3 text-xs font-semibold text-stone-500">
            {AUDIT_FILTERS.find(([kind]) => kind === entry.kind)?.[1]}
            {entry.kind === "otp" && " · Toàn hệ thống"}
          </p>
          {entry.kind === "connections" && (
            <ConnectionLogs items={[entry.item]} />
          )}
          {entry.kind === "submissions" && (
            <SubmissionLogs items={[entry.item]} />
          )}
          {entry.kind === "activity" && <ActivityLogs items={[entry.item]} />}
          {entry.kind === "otp" && (
            <OtpAttemptLogs items={[entry.item]} showNotice={false} />
          )}
        </article>
      ))}
    </div>
  );
}
