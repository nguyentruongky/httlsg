import type { ReactNode } from "react";
import {
  Vote,
  Ban,
  CircleCheck,
  CircleX,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { ElectionStatCard } from "./election-stat-card";
import {
  electionSummaryMetrics,
  type ElectionMetricId,
} from "./domain/summary-metrics";
import type { ElectionSummary } from "./domain/types";

const icons: Record<ElectionMetricId, LucideIcon> = {
  received: Vote,
  void: Ban,
  valid: CircleCheck,
  invalid: CircleX,
  blank: FileText,
};

/** The caller owns saving the counted-ballot total; this panel only renders. */
export function ElectionResultsMetrics({
  summary,
  countedBallots,
}: {
  summary: Partial<ElectionSummary>;
  countedBallots?: ReactNode;
}) {
  return (
    <dl
      aria-label="Thống kê kết quả bầu cử"
      tabIndex={0}
      className="grid max-w-full min-w-0 auto-cols-[15rem] grid-flow-col gap-3 overflow-x-auto pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-3 sm:gap-4"
    >
      {countedBallots}
      {electionSummaryMetrics(summary).map(({ id, ...metric }) => (
        <ElectionStatCard key={id} {...metric} icon={icons[id]} />
      ))}
    </dl>
  );
}
