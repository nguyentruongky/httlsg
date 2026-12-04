import { usePublicJoinLock } from "./use-public-join-lock";
import { useEntryLocation } from "./use-entry-location";
import { createElectionPolling } from "../polling";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  MAX_ELECTION_SELECTIONS,
  PUBLIC_ELECTION_POLL_MS,
  formatElectionOtpInput,
  ELECTION_OTP_PATTERN,
  type PublicElectionJoin,
  type PublicElectionSession,
} from "@org/core";
import {
  publicElectionRequest,
  PublicElectionError,
  publicErrorMessage,
} from "./api";
import { verifyPublicElectionLocation } from "./location-verification";
import { submitPublicElectionVote } from "./vote-submission";
import { readPublicDraft, storePublicDraft } from "./draft";
const initialId = () =>
  /^\/bau-cu\/([a-f0-9-]{36})\/?$/i.exec(window.location.pathname)?.[1] ?? "";
const initialPin = () => {
  const params = new URLSearchParams(window.location.search);
  return formatElectionOtpInput(params.get("code") ?? "");
};
// Error codes that indicate the user is not eligible to join this election
const INELIGIBLE_ERROR_CODES = new Set([
  "SESSION_CLOSED",
  "SESSION_CANCELLED",
  "SESSION_CHECKING",
  "SESSION_NOT_FOUND",
  "SESSION_CHANGED",
  "DEVICE_ALREADY_JOINED",
  "OTP_ALREADY_USED",
  "SESSION_NOT_OPEN",
  "SESSION_UNAVAILABLE",
  "LOCATION_REQUIRED",
  "LOCATION_CHALLENGE_EXPIRED",
]);
// Error codes that should NOT clear the PIN (user should see error and retry with different code)
const PERSISTENT_ERROR_CODES = new Set([
  "OTP_ALREADY_USED",
  "DEVICE_ALREADY_JOINED",
  "SESSION_NOT_FOUND",
  "SESSION_CHANGED",
  "INVALID_OTP",
  "INVALID_OTP_FORMAT",
]);
export function usePublicElection() {
  const [sessionId, setSessionId] = useState(initialId);
  const [session, setSession] = useState<PublicElectionSession | null>(null);
  const entryLocation = useEntryLocation(!sessionId);
  const [selected, setSelected] = useState<number[]>(() =>
    readPublicDraft(initialId()),
  );
  const [tab, setTab] = useState<"candidates" | "selected">("candidates");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [networkError, setNetworkError] = useState("");
  const [busy, setBusy] = useState(false);
  const [connectionApproved, setConnectionApproved] = useState(false);
  const [loading, setLoading] = useState(Boolean(initialId()));
  const [pendingEntryPin, setPendingEntryPin] = useState(initialPin);
  const qrAttempted = useRef(false);
  const joinFailure = useRef("");
  const [ineligibleError, setIneligibleError] = useState<{
    code: string;
    message: string;
  } | null>(null);
  const [lastFailedPin, setLastFailedPin] = useState<string | null>(null);
  const [failureCount, setFailureCount] = useState(0);
  const joinLock = usePublicJoinLock(!sessionId);
  const { deviceLocked, lockExpiresAt, applyLockedUntil } = joinLock;
  const [attempt, setAttempt] = useState<{
    distance: number;
    accuracy: number;
  } | null>(null);
  const busyRef = useRef(false);
  const submissionController = useRef<AbortController | null>(null);
  const snapshot = useRef(session);
  snapshot.current = session;
  const currentId = useRef(sessionId);
  currentId.current = sessionId;
  const mounted = useRef(true);
  useEffect(() => () => submissionController.current?.abort(), [sessionId]);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const leave = useCallback(() => {
    submissionController.current?.abort();
    setConnectionApproved(false);
    setError("");
    entryLocation.clear();
    setPendingEntryPin("");
    qrAttempted.current = false;
    setNetworkError("");
    setIneligibleError(null);
    setLastFailedPin(null);
    setFailureCount(0);
    setSessionId("");
    setSession(null);
    setQuery("");
    setSelected([]);
    setAttempt(null);
    window.history.replaceState({}, "", "/bau-cu");
  }, [entryLocation.clear]);
  const accept = useCallback((value: PublicElectionSession) => {
    if (!mounted.current) return;
    if (!value.location.verified) setConnectionApproved(false);
    setIneligibleError(null);
    setLastFailedPin(null);
    setFailureCount(0);
    setSession((previous) =>
      previous?.id === value.id && previous.receipt && !value.receipt
        ? previous
        : value,
    );
    setNetworkError("");
  }, []);
  const refresh = useCallback(async () => {
    if (!sessionId) throw new Error("Vui lòng tham gia phiên bầu cử.");
    const value = await publicElectionRequest<PublicElectionSession>(sessionId);
    if (currentId.current === sessionId) accept(value);
    return value;
  }, [sessionId, accept]);
  useEffect(() => {
    if (!sessionId) {
      setLoading(false);
      return;
    }
    const known = snapshot.current?.id === sessionId ? snapshot.current : null;
    const polling = createElectionPolling({
      intervalMs: PUBLIC_ELECTION_POLL_MS,
      initialRead: !known,
      initiallyPolling: known?.status === "open" && !known.receipt,
      load: async (signal) => {
        const value = await publicElectionRequest<PublicElectionSession>(
          sessionId,
          undefined,
          signal,
        );
        if (signal.aborted || currentId.current !== sessionId) return false;
        accept(value);
        setLoading(false);
        return value.status === "open" && !value.receipt;
      },
      onError: (error) => {
        setLoading(false);
        if (
          error instanceof PublicElectionError &&
          [401, 403, 404, 409, 410].includes(error.status)
        ) {
          leave();
          setError(error.message);
        } else
          setNetworkError(
            "Mất kết nối phiên bầu cử. Lựa chọn được giữ trên thiết bị; vui lòng kết nối lại trước khi gửi.",
          );
      },
    });
    return polling.stop;
  }, [sessionId, session?.status, Boolean(session?.receipt), accept, leave]);

  useEffect(() => {
    if (sessionId) storePublicDraft(sessionId, selected);
  }, [selected, sessionId]);
  const join = useCallback(
    async (credentials: PublicElectionJoin) => {
      if (
        busyRef.current ||
        (!credentials.locationOverrideApproval &&
          (!entryLocation.eligible || entryLocation.checking)) ||
        !joinLock.ready ||
        (lockExpiresAt !== null && lockExpiresAt > Date.now())
      ) {
        joinFailure.current = "Vui lòng đợi kiểm tra thiết bị hoặc thử lại.";
        return false;
      }
      qrAttempted.current = true;
      setPendingEntryPin(credentials.pin);
      joinFailure.current = "";
      busyRef.current = true;
      const controller = new AbortController();
      submissionController.current = controller;
      setBusy(true);
      setError("");
      setIneligibleError(null);
      try {
        const value = await publicElectionRequest<PublicElectionSession>(
          "join",
          {
            ...credentials,
            locationOverrideApproval:
              credentials.locationOverrideApproval ?? entryLocation.approval,
          },
          controller.signal,
        );
        if (!mounted.current || controller.signal.aborted) return false;
        setConnectionApproved(false);
        setSelected(readPublicDraft(value.id));
        setSessionId(value.id);
        currentId.current = value.id;
        accept(value);
        setAttempt(null);
        setTab("candidates");
        setLastFailedPin(null);
        setPendingEntryPin("");
        window.history.replaceState({}, "", `/bau-cu/${value.id}`);
        // Clear the code from URL after successful join
        if (window.location.search) {
          window.history.replaceState({}, "", window.location.pathname);
        }
        return true;
      } catch (error) {
        if (mounted.current && !controller.signal.aborted) {
          const message = publicErrorMessage(error);
          setError(message);
          joinFailure.current = message;
          const errorCode =
            error instanceof PublicElectionError ? error.code : null;
          if (
            errorCode &&
            [
              "LOCATION_OUTSIDE",
              "LOCATION_IP_UNKNOWN",
              "LOCATION_APPROVAL_EXPIRED",
            ].includes(errorCode)
          )
            entryLocation.block(
              message,
              errorCode === "LOCATION_OUTSIDE"
                ? "location_outside"
                : "location_failed",
            );
          const errorData =
            error instanceof PublicElectionError ? error.data : null;
          // Track failure count for wrong code and ineligible attempts
          // Top error shows for 1st and 2nd attempts; eligibility error shows on 3rd
          const isWrongCode =
            errorCode === "INVALID_OTP" || errorCode === "INVALID_OTP_FORMAT";
          const isIneligible =
            errorCode && INELIGIBLE_ERROR_CODES.has(errorCode);
          const isLocked = errorCode === "OTP_LOCKED";

          if (isLocked) {
            setError("");
            if (errorData?.lockedUntil) {
              await applyLockedUntil(errorData.lockedUntil);
            } else {
              await joinLock.refresh();
            }
            setFailureCount(3);
          } else if (isWrongCode || isIneligible) {
            // Extract failure count from error message: "Mã OTP không hợp lệ. Còn X lần thử trước khi thiết bị bị khóa."
            const match = message.match(/Còn (\d+) lần thử/);
            if (match) {
              const remaining = parseInt(match[1], 10);
              setFailureCount(3 - remaining); // 1, 2, or 3
            } else {
              setFailureCount((prev) => prev + 1);
            }
          } else {
            // Reset failure count for other errors
            setFailureCount(0);
          }

          if (isIneligible) {
            setIneligibleError({ code: errorCode!, message });
          }
          // Persist the failed PIN for error display (don't clear for certain errors)
          if (errorCode && PERSISTENT_ERROR_CODES.has(errorCode)) {
            setLastFailedPin(credentials.pin);
          }
        }
        return false;
      } finally {
        busyRef.current = false;
        if (mounted.current) setBusy(false);
      }
    },
    [
      accept,
      session,
      joinLock.ready,
      joinLock.refresh,
      lockExpiresAt,
      applyLockedUntil,
      entryLocation.eligible,
      entryLocation.checking,
      entryLocation.approval,
      entryLocation.block,
    ],
  );
  useEffect(() => {
    if (
      !pendingEntryPin ||
      !ELECTION_OTP_PATTERN.test(pendingEntryPin) ||
      sessionId ||
      busy ||
      !joinLock.ready ||
      deviceLocked ||
      !entryLocation.eligible ||
      entryLocation.checking ||
      qrAttempted.current
    )
      return;
    qrAttempted.current = true;
    void join({ pin: pendingEntryPin });
  }, [
    pendingEntryPin,
    sessionId,
    busy,
    joinLock.ready,
    deviceLocked,
    entryLocation.eligible,
    entryLocation.checking,
    join,
  ]);
  const overrideLocation = async (secret: string): Promise<void> => {
    if (busyRef.current)
      throw new Error("Vui lòng đợi thao tác hiện tại hoàn tất.");
    const current = snapshot.current;
    if (!current) {
      // Claim QR resumption before approval updates can trigger the auto-join effect.
      const wasAttempted = qrAttempted.current;
      if (pendingEntryPin) qrAttempted.current = true;
      const approval = await entryLocation
        .approve(secret)
        .catch((error: unknown) => {
          qrAttempted.current = wasAttempted;
          throw error;
        });
      setError("");
      if (pendingEntryPin) {
        const accepted = await join({
          pin: pendingEntryPin,
          locationOverrideApproval: approval.token,
        });
        if (!accepted)
          throw new Error(
            joinFailure.current || "Không thể mở cuộc bầu cử từ mã QR.",
          );
      }
      return;
    }
    busyRef.current = true;
    const controller = new AbortController();
    submissionController.current = controller;
    setBusy(true);
    try {
      const verified = await verifyPublicElectionLocation(
        current,
        controller.signal,
        secret,
      );
      if (
        !mounted.current ||
        controller.signal.aborted ||
        currentId.current !== current.id
      )
        throw new DOMException("Phiên xác nhận đã thay đổi.", "AbortError");
      accept(verified.session);
      setError("");
      setConnectionApproved(false);
    } finally {
      busyRef.current = false;
      if (mounted.current) setBusy(false);
    }
  };
  const verify = async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    const controller = new AbortController();
    submissionController.current = controller;
    setBusy(true);
    setError("");
    try {
      const fresh = snapshot.current ?? (await refresh());
      const verified = await verifyPublicElectionLocation(
        fresh,
        controller.signal,
      );
      if (
        !mounted.current ||
        controller.signal.aborted ||
        currentId.current !== fresh.id
      )
        return;
      setAttempt(null);
      if (currentId.current === fresh.id) accept(verified.session);
    } catch (error) {
      if (mounted.current && !controller.signal.aborted)
        setError(publicErrorMessage(error));
    } finally {
      busyRef.current = false;
      if (mounted.current) setBusy(false);
    }
  };
  const toggle = (id: number) => {
    if (
      busyRef.current ||
      session?.status !== "open" ||
      !session.location.verified
    )
      return;
    if (!session.candidates.some((candidate) => candidate.id === id)) return;
    setError("");
    setSelected((current) => {
      if (current.includes(id)) return current.filter((value) => value !== id);
      if (current.length >= MAX_ELECTION_SELECTIONS) return current;
      return [...current, id];
    });
    if (!selected.includes(id) && selected.length >= MAX_ELECTION_SELECTIONS)
      setError(
        `Bạn đã chọn tối đa ${MAX_ELECTION_SELECTIONS} ứng viên. Bỏ chọn một người để chọn người khác.`,
      );
  };
  const submit = async () => {
    const current = snapshot.current;
    if (busyRef.current || !sessionId || !current || current.receipt) return;
    busyRef.current = true;
    const controller = new AbortController();
    submissionController.current = controller;
    setBusy(true);
    setError("");
    try {
      const value = await submitPublicElectionVote(
        current,
        selected,
        controller.signal,
      );
      if (
        !mounted.current ||
        currentId.current !== current.id ||
        controller.signal.aborted
      )
        return;
      accept(value);
      setSelected([]);
      storePublicDraft(sessionId, []);
    } catch (error) {
      if (
        !mounted.current ||
        currentId.current !== current.id ||
        controller.signal.aborted
      )
        return;
      setError(publicErrorMessage(error));
      if (
        error instanceof PublicElectionError &&
        [
          "ALREADY_VOTED",
          "LOCATION_REQUIRED",
          "SESSION_CLOSED",
          "LOCATION_CHALLENGE_EXPIRED",
        ].includes(error.code ?? "")
      )
        await refresh().catch(() => {});
    } finally {
      busyRef.current = false;
      if (mounted.current) setBusy(false);
    }
  };
  return {
    session,
    connectionApproved,
    approveConnection: (verified: PublicElectionSession | null) => {
      if (verified) accept(verified);
      setConnectionApproved(true);
    },
    selected,
    tab,
    setTab,
    query,
    setQuery,
    error,
    entryLocation,
    overrideLocation,
    setError,
    networkError,
    busy,
    loading,
    attempt,
    join,
    verify,
    toggle,
    submit,
    leave,
    refresh,
    initialPin: pendingEntryPin,
    ineligibleError,
    lastFailedPin,
    deviceLocked,
    lockExpiresAt,
    joinLock,
    failureCount,
  };
}
