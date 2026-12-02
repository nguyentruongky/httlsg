import { navigateClient } from "../../client-router";
import { ElectionTabs } from "./ElectionTabs";
import { ElectionAudit } from "../election-audit";
import { ElectionResults } from "../election-results";
import { ElectionSettingsTabs } from "./ElectionSettingsTabs";
import { useElectionResultsPolling } from "../use-election-results-polling";
import { ElectionStatCard } from "../election-stat-card";
import { CountedBallotsCard } from "../counted-ballots-card";
import { Tickets } from "../election-page";
import { ElectionActions } from "../election-actions";
import { ElectionResultsHeader } from "../election-results-header";
import { useCallback, useEffect, useRef, useState } from "react";
import { apiRequest, authenticatedFetch } from "@org/core";
import { Button, Dialog, useToast, cn } from "@org/ui";
import {
  List,
  Settings2,
  Users,
  ClipboardList,
  BarChart3,
  Play,
  Square,
  FileChartColumn,
  ChevronDown,
  UsersRound,
  Vote,
  CircleCheck,
  CircleX,
  Ban,
  FileText,
  Pencil,
  type LucideIcon,
} from "lucide-react";
import { downloadElectionFile, localMeta } from "../local-election";
import {
  electionPhase,
  type ElectionPhase,
  ELECTION_PHASE_LABELS,
} from "@org/core";
import { LoadingView } from "@org/ui";

const post = (path: string, data: unknown = {}) =>
  apiRequest<any>(path, { method: "POST", body: JSON.stringify(data) });

type Run = (fn: () => Promise<unknown>) => Promise<void>;

interface ElectionDetailViewProps {
  electionId: string;
  organizationId?: string;
  detail: any;
  tab: number;
  setTab: (tab: number) => void;
  admin: boolean;
  user: any;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  run: Run;
  countdown: {
    open: boolean;
    action: "start-online" | "start-checking" | "manual-checking";
    seconds: number;
  };
  setCountdown: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      action: "start-online" | "start-checking" | "manual-checking";
      seconds: number;
    }>
  >;
  cancelCountdown: () => void;
  handleStartRound: (nextPhase: "online" | "checking") => void;
  handleManualChecking: () => void;
  setExecuteFunctions: (fns: {
    executeStartRound: (phase: "online" | "checking") => void;
    executeManualChecking: () => void;
  }) => void;
}

export function ElectionDetailView({
  electionId,
  organizationId,
  detail,
  tab,
  setTab,
  admin,
  user,
  load,
  refresh,
  run,
  countdown,
  setCountdown,
  cancelCountdown,
  handleStartRound,
  handleManualChecking,
  setExecuteFunctions,
}: ElectionDetailViewProps) {
  const { toast } = useToast();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [closeError, setCloseError] = useState("");

  const electionName = detail?.election?.name ?? "";
  const electionType = detail?.election?.type ?? "church";
  const rounds = detail?.rounds ?? [];
  const round = rounds.at(-1);

  const executeRef = useRef<{
    executeStartRound: ((phase: "online" | "checking") => void) | null;
    executeManualChecking: (() => void) | null;
  }>({ executeStartRound: null, executeManualChecking: null });

  return (
    <div className="min-h-screen min-w-0 w-full max-w-full bg-white text-[#1c1b18]">
      <main
        className={cn(
          "mx-auto min-w-0 w-full space-y-5 pb-24",
          tab === 0 || tab === 2 ? "max-w-7xl" : "max-w-6xl",
        )}
      >
        {tab === 2 && (
          <header className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[#1c1b18]">
              {electionName}
            </h1>
          </header>
        )}
        {tab === 1 && (
          <header className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[#1c1b18]">
              {electionName}
            </h1>
          </header>
        )}

        {error && (
          <p role="alert" className="text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        {tab === 1 && detail?.election?.description && (
          <p className="text-sm text-[#5c5a54]">
            {detail.election.description}
          </p>
        )}

        <section className="min-w-0 max-w-full">
          {tab === 0 && (
            <div className="space-y-5">
              {admin &&
                (round ? (
                  <ElectionResults
                    round={round}
                    electionName={electionName}
                    run={run}
                    refresh={load}
                    canManageRound={admin}
                    onSuccess={(msg) => toast({ title: msg })}
                    headerOnly
                    electionType={electionType}
                    countdown={countdown}
                    setCountdown={setCountdown}
                    cancelCountdown={cancelCountdown}
                    handleStartRound={handleStartRound}
                    handleManualChecking={handleManualChecking}
                    setExecuteFunctions={setExecuteFunctions}
                  />
                ) : (
                  <ElectionResultsHeader title={electionName} status="draft" />
                ))}
              <ElectionSettingsTabs
                electionId={Number(electionId)}
                election={detail.election}
                organizationId={organizationId}
                round={round}
                rounds={rounds}
                user={user}
                run={run}
                electionType={electionType}
                electionName={electionName}
                refresh={load}
                admin={admin}
              />
            </div>
          )}
          {tab === 1 && (
            <ElectionAudit election={Number(electionId)} run={run} />
          )}
          {tab === 2 && round && (
            <div className="space-y-5">
              <ElectionResults
                round={round}
                electionName={electionName}
                run={run}
                refresh={load}
                canManageRound={admin}
                onSuccess={(msg) => toast({ title: msg })}
                ballots={<Tickets round={round} user={user} run={run} />}
                electionType={electionType}
                countdown={countdown}
                setCountdown={setCountdown}
                cancelCountdown={cancelCountdown}
                handleStartRound={handleStartRound}
                handleManualChecking={handleManualChecking}
                setExecuteFunctions={setExecuteFunctions}
                hideHeader
              />
            </div>
          )}
          {tab === 2 && !round && (
            <p className="text-sm text-[#6b6963]">
              Chưa lưu danh sách ứng viên.
            </p>
          )}
        </section>

        <ElectionTabs tab={tab} setTab={setTab} round={round} />
      </main>
    </div>
  );
}
