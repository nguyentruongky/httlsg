import { useCallback, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { PublicElectionDevice } from "@org/core";
import { readPublicElectionDevice, publicErrorMessage } from "./api";

const queryKey = ["public-election", "join-lock", "browser-v2"] as const;
const syncKey = "election-browser-lock-v2";

/** The server owns lock expiry; browser messages only accelerate revalidation. */
export function usePublicJoinLock(active: boolean) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey,
    queryFn: ({ signal }) => readPublicElectionDevice(signal),
    enabled: active,
    staleTime: 0,
    retry: false,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
    refetchOnReconnect: "always",
    // Normal tabs share the cookie and broadcast lock changes. Private windows
    // have their own admission/lock, so unlocked entry screens need no timer.
    refetchInterval: active
      ? (query) => (query.state.data?.lockStatus.locked ? 5000 : false)
      : false,
    refetchIntervalInBackground: false,
  });
  const applyLockedUntil = useCallback(
    async (lockedUntil: string) => {
      const deadline = Date.parse(lockedUntil);
      if (!Number.isFinite(deadline) || deadline <= Date.now()) {
        await client.invalidateQueries({ queryKey });
        return;
      }
      // Cancel older unlocked responses before installing an authoritative join error.
      await client.cancelQueries({ queryKey });
      client.setQueryData<PublicElectionDevice>(queryKey, {
        ready: true,
        lockStatus: {
          locked: true,
          lockedUntil,
          expiresAt: lockedUntil,
          failures: 3,
        },
      });
      try {
        localStorage.setItem(syncKey, JSON.stringify({ expiresAt: deadline }));
      } catch {
        /* Storage may be disabled; server enforcement still applies. */
      }
      if (typeof BroadcastChannel !== "undefined") {
        const channel = new BroadcastChannel(syncKey);
        channel.postMessage({ type: "lock-changed", expiresAt: deadline });
        channel.close();
      }
    },
    [client],
  );

  useEffect(() => {
    if (!active) return;
    const synchronize = (expiresAt?: unknown) => {
      if (
        typeof expiresAt === "number" &&
        Number.isFinite(expiresAt) &&
        expiresAt > Date.now()
      ) {
        void client.cancelQueries({ queryKey }).then(() => {
          const lockedUntil = new Date(expiresAt).toISOString();
          client.setQueryData<PublicElectionDevice>(queryKey, {
            ready: true,
            lockStatus: {
              locked: true,
              lockedUntil,
              expiresAt: lockedUntil,
              failures: 3,
            },
          });
          void client.invalidateQueries({ queryKey });
        });
      } else void client.invalidateQueries({ queryKey });
    };
    const storage = (event: StorageEvent) => {
      if (event.key !== syncKey) return;
      try {
        const value: unknown = event.newValue
          ? JSON.parse(event.newValue)
          : null;
        synchronize(
          value && typeof value === "object" && "expiresAt" in value
            ? value.expiresAt
            : undefined,
        );
      } catch {
        synchronize();
      }
    };
    const channel =
      typeof BroadcastChannel !== "undefined"
        ? new BroadcastChannel(syncKey)
        : null;
    const message = (event: MessageEvent) => {
      if (event.data?.type === "lock-changed")
        synchronize(event.data.expiresAt);
    };
    const focus = () => {
      if (!document.hidden) void client.invalidateQueries({ queryKey });
    };
    channel?.addEventListener("message", message);
    window.addEventListener("storage", storage);
    window.addEventListener("focus", focus);
    document.addEventListener("visibilitychange", focus);
    return () => {
      channel?.close();
      window.removeEventListener("storage", storage);
      window.removeEventListener("focus", focus);
      document.removeEventListener("visibilitychange", focus);
    };
  }, [active, client]);

  const deadline = query.data?.lockStatus.lockedUntil;
  const lockExpiresAt = deadline ? Date.parse(deadline) : null;
  return {
    ready:
      query.isFetchedAfterMount &&
      (query.isSuccess ||
        Boolean(
          query.data?.lockStatus.locked &&
          lockExpiresAt &&
          lockExpiresAt > Date.now(),
        )),
    checking: query.isFetching,
    error: query.isError ? publicErrorMessage(query.error) : "",
    deviceLocked: Boolean(
      query.data?.lockStatus.locked &&
      lockExpiresAt &&
      lockExpiresAt > Date.now(),
    ),
    lockExpiresAt,
    applyLockedUntil,
    refresh: query.refetch,
  };
}
