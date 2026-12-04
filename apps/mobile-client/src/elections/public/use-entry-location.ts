import { useCallback, useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { readPublicEntryLocation, publicErrorMessage } from "./api";
import { createRequestId, type PublicEntryLocation } from "@org/core";
import { electionKeys } from "../hooks/query-keys";

type Approval = { token: string; expiresAt: number };
export function useEntryLocation(enabled: boolean) {
  const [scope] = useState(createRequestId);
  const [approval, setApproval] = useState<Approval | null>(null);
  const [blocked, setBlocked] = useState<{
    message: string;
    reason: NonNullable<PublicEntryLocation["reason"]>;
  } | null>(null);
  const active = useRef(enabled);
  const controller = useRef<AbortController | null>(null);
  const query = useQuery({
    queryKey: electionKeys.publicEntryLocation(scope),
    queryFn: ({ signal }) => readPublicEntryLocation(undefined, signal),
    enabled,
    retry: false,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
  const mutation = useMutation({
    gcTime: 0,
    mutationFn: (secret: string) => {
      controller.current?.abort();
      controller.current = new AbortController();
      return readPublicEntryLocation(secret, controller.current.signal);
    },
  });
  useEffect(() => {
    active.current = enabled;
    return () => {
      active.current = false;
      controller.current?.abort();
    };
  }, [enabled]);
  useEffect(() => {
    if (!approval) return;
    const timer = setTimeout(
      () => setApproval(null),
      Math.max(0, approval.expiresAt - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [approval]);
  useEffect(() => {
    if (!enabled) {
      setApproval(null);
      setBlocked(null);
    }
  }, [enabled]);
  const approve = async (secret: string) => {
    try {
      const result = await mutation.mutateAsync(secret);
      if (!active.current)
        throw new DOMException("Đã hủy xác nhận.", "AbortError");
      if (!result.eligible || !result.approval || !result.expiresAt)
        throw new Error(result.message);
      setApproval({ token: result.approval, expiresAt: result.expiresAt });
      setBlocked(null);
      return { token: result.approval, expiresAt: result.expiresAt };
    } finally {
      mutation.reset();
    }
  };
  const retry = async () => {
    setBlocked(null);
    await query.refetch();
  };
  const block = useCallback(
    (
      message: string,
      reason: NonNullable<PublicEntryLocation["reason"]> = "location_failed",
    ) => {
      setBlocked({ message, reason });
      setApproval(null);
    },
    [],
  );
  const clear = useCallback(() => {
    setApproval(null);
    setBlocked(null);
  }, []);
  const approved = approval !== null && approval.expiresAt > Date.now();
  return {
    eligible:
      !blocked &&
      (approved ||
        (query.isSuccess &&
          query.isFetchedAfterMount &&
          !query.isFetching &&
          query.data.eligible)),
    checking: query.isFetching || mutation.isPending,
    message:
      blocked?.message ??
      (approved
        ? "Đã xác nhận khu vực. Bạn có thể nhập mã OTP."
        : query.error
          ? publicErrorMessage(query.error)
          : (query.data?.message ?? "Đang kiểm tra khu vực kết nối…")),
    approval: approved ? approval.token : undefined,
    issueReason:
      approved || query.isFetching || mutation.isPending
        ? null
        : (blocked?.reason ??
          (query.error
            ? ("network" as const)
            : query.data?.eligible === false
              ? (query.data.reason ?? "location_failed")
              : null)),
    approve,
    retry,
    block,
    clear,
  };
}
