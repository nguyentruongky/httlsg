import { LoadingView } from "@org/ui";
import { useEffect, useState } from "react";
import { flushPublicConnectionReports } from "./connection-check";
import { Button } from "@org/ui";
import { usePublicElection } from "./use-public-election";
import { PublicConnectionCheck } from "./connection-check-card";
import { PublicJoinCard } from "./join-card";
import { ElectionEligibilityError } from "./eligibility-error";
import { PublicSessionLobby } from "./session-lobby";
import { PublicCandidateSelection } from "./candidate-selection";
import { useLocationOverride } from "./use-location-override";
import { LocationOverrideDialog } from "./location-override-dialog";
export function PublicElectionPage() {
  const election = usePublicElection();
  const [failedSession, setFailedSession] = useState<string | null>(null);
  const [checkRevision, setCheckRevision] = useState(0);
  const override = useLocationOverride(async (secret) => {
    await election.overrideLocation(secret);
    setFailedSession(null);
    setCheckRevision((value) => value + 1);
  });
  const session = election.session;
  useEffect(() => {
    if (!session || session.status !== "open" || session.receipt) return;
    const controller = new AbortController();
    const flush = () => {
      if (!document.hidden && navigator.onLine)
        void flushPublicConnectionReports(session.id, controller.signal);
    };
    flush();
    window.addEventListener("online", flush);
    return () => {
      controller.abort();
      window.removeEventListener("online", flush);
    };
  }, [session?.id, session?.status, Boolean(session?.receipt)]);
  const closed = Boolean(
    session &&
    ["closed", "cancelled"].includes(session.status) &&
    !session.receipt,
  );
  const needsCheck = Boolean(
    session &&
    !session.receipt &&
    !closed &&
    session.status !== "checking" &&
    (!election.connectionApproved || !session.location.verified),
  );
  const failed = Boolean(session && failedSession === session.id);
  const entryIssue =
    !session && election.initialPin ? election.entryLocation.issueReason : null;
  const blocked = closed || (needsCheck && failed) || Boolean(entryIssue);
  const ineligible = Boolean(election.ineligibleError);
  const showEligibilityError =
    !election.deviceLocked &&
    ineligible &&
    (election.failureCount >= 3 ||
      election.ineligibleError?.code === "OTP_LOCKED");
  const restart = () => {
    setFailedSession(null);
    election.leave();
  };
  const qrResolving = Boolean(
    !session &&
    election.initialPin &&
    !entryIssue &&
    !election.error &&
    !election.deviceLocked,
  );
  const showEntry =
    !election.loading && !session && !entryIssue && !qrResolving;
  // Clear URL code param after initial processing to prevent re-processing on refresh
  useEffect(() => {
    if (election.initialPin && window.location.search) {
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, [election.initialPin]);
  return (
    <main
      onClick={override.onPageClick}
      className={`mobile-client min-h-dvh touch-manipulation px-4 pb-8 pt-[max(1.5rem,env(safe-area-inset-top))] text-[#20211d] sm:px-6 ${blocked ? "bg-white" : "bg-[#f8f7f3]"}`}
    >
      <div className="mx-auto max-w-2xl space-y-5">
        {session && !needsCheck && !closed && !showEligibilityError && (
          <header className="flex items-start justify-between gap-3">
            <h1 className="mt-2 text-2xl font-bold leading-tight">
              {session.title}
            </h1>
          </header>
        )}
        {election.networkError &&
          !needsCheck &&
          !blocked &&
          !showEligibilityError && (
            <div
              role="status"
              className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
            >
              <p>{election.networkError}</p>
              <Button
                variant="outline"
                className="mt-3"
                onClick={() => void election.refresh().catch(() => {})}
              >
                Thử kết nối lại
              </Button>
            </div>
          )}
        {election.loading && !session && !showEligibilityError && (
          <LoadingView message="Đang tải phiên bầu cử…" />
        )}
        {showEligibilityError && (
          <ElectionEligibilityError
            session={session ?? { title: "Bầu cử trực tuyến" }}
            reason={
              election.ineligibleError?.code === "SESSION_CHANGED"
                ? "session_changed"
                : "session_unavailable"
            }
            message={election.ineligibleError?.message}
            onBack={restart}
          />
        )}
        {entryIssue && !showEligibilityError && (
          <ElectionEligibilityError
            session={{ title: "Bầu cử trực tuyến" }}
            reason={entryIssue}
            message={election.entryLocation.message}
            onBack={restart}
          />
        )}
        {qrResolving && election.joinLock.ready && !showEligibilityError && (
          <LoadingView
            message={
              election.entryLocation.checking
                ? "Đang kiểm tra khu vực kết nối…"
                : "Đang mở bầu cử…"
            }
          />
        )}
        {!session &&
          !entryIssue &&
          !election.joinLock.ready &&
          (election.joinLock.error ? (
            <div role="alert" className="space-y-3 text-center">
              <p>{election.joinLock.error}</p>
              <Button
                disabled={election.joinLock.checking}
                onClick={() => void election.joinLock.refresh()}
              >
                Thử lại
              </Button>
            </div>
          ) : (
            <LoadingView message="Đang kiểm tra trạng thái thiết bị…" />
          ))}
        {showEntry && election.joinLock.ready && !showEligibilityError && (
          <PublicJoinCard
            busy={election.busy || needsCheck}
            silent={needsCheck}
            onJoin={election.join}
            initialPin={election.initialPin}
            error={election.error}
            locationEligible={election.entryLocation.eligible}
            locationChecking={election.entryLocation.checking}
            locationMessage={election.entryLocation.message}
            onRetryLocation={() => void election.entryLocation.retry()}
            deviceLocked={election.deviceLocked}
            lockExpiresAt={election.lockExpiresAt}
          />
        )}
        {session &&
          (session.receipt || session.status === "checking" ? (
            <PublicSessionLobby
              session={session}
              onLeave={restart}
              onRefresh={() => void election.refresh().catch(() => {})}
            />
          ) : closed ? (
            <ElectionEligibilityError
              session={session}
              reason="session_unavailable"
              onBack={restart}
            />
          ) : needsCheck ? (
            <PublicConnectionCheck
              key={`${session.id}:${checkRevision}`}
              session={session}
              onContinue={election.approveConnection}
              onRestart={restart}
              onFailure={() => setFailedSession(session.id)}
            />
          ) : session.status === "waiting" ? (
            <PublicSessionLobby
              session={session}
              onLeave={restart}
              onRefresh={() => void election.refresh().catch(() => {})}
            />
          ) : (
            <PublicCandidateSelection
              session={session}
              selected={election.selected}
              tab={election.tab}
              onTab={election.setTab}
              query={election.query}
              onQuery={election.setQuery}
              busy={election.busy}
              offline={Boolean(election.networkError)}
              onToggle={election.toggle}
              onSubmit={() => void election.submit()}
            />
          ))}
        {session && !needsCheck && election.error && (
          <p
            role="alert"
            className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive"
          >
            {election.error}
          </p>
        )}
      </div>
      <LocationOverrideDialog
        open={override.open}
        pending={override.pending}
        error={override.error}
        onOpenChange={override.onOpenChange}
        onConfirm={override.confirm}
      />
    </main>
  );
}
