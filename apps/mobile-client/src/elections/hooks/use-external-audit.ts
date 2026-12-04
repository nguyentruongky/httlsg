import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth, electionAdmin } from "@org/core";
import {
  fetchExternalAuditStatus,
  deliverExternalAudit,
  reconcileExternalAudit,
} from "../api/external-audit";
import { electionKeys } from "./query-keys";
export function useExternalAudit(electionId: number) {
  const user = useAuth()?.user;
  const client = useQueryClient();
  const key = electionKeys.externalAudit(electionId, user?.id ?? "anonymous");
  const enabled = Boolean(user && electionAdmin(user));
  const status = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => fetchExternalAuditStatus(electionId, signal),
    enabled,
    refetchOnWindowFocus: false,
    refetchInterval: (query) =>
      query.state.data?.ingestConfigured && query.state.data.pending > 0
        ? 15000
        : false,
  });
  const delivery = useMutation({
    mutationFn: () => deliverExternalAudit(electionId),
    onSuccess: (value) => client.setQueryData(key, value),
  });
  const reconciliation = useMutation({
    mutationFn: () => reconcileExternalAudit(electionId),
    onSuccess: (value) => client.setQueryData(key, value.status),
  });
  return { enabled, status, delivery, reconciliation };
}
