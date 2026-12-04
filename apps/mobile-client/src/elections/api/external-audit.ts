import {
  apiRequest,
  ExternalAuditStatusSchema,
  ExternalAuditReportSchema,
} from "@org/core";
const path = (id: number) => `/api/elections/${id}/external-audit`;
export async function fetchExternalAuditStatus(
  id: number,
  signal?: AbortSignal,
) {
  return ExternalAuditStatusSchema.parse(
    await apiRequest<unknown>(path(id), { signal }),
  );
}
export async function deliverExternalAudit(id: number) {
  return ExternalAuditStatusSchema.parse(
    await apiRequest<unknown>(path(id), {
      method: "POST",
      body: JSON.stringify({ action: "deliver" }),
    }),
  );
}
export async function reconcileExternalAudit(id: number) {
  return ExternalAuditReportSchema.parse(
    await apiRequest<unknown>(path(id), {
      method: "POST",
      body: JSON.stringify({ action: "reconcile" }),
    }),
  );
}
