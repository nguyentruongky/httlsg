export type DatabasePoolSnapshot = {
  max: number;
  total: number;
  idle: number;
  waiting: number;
};

/** Only constant classifications are logged, never raw SQL/driver messages. */
export function databaseErrorDetails(error: unknown) {
  const value = error !== null && typeof error === "object" ? error : null;
  const rawCode = value && "code" in value ? value.code : undefined;
  const code =
    typeof rawCode === "string" && /^[A-Z0-9_]{2,40}$/.test(rawCode)
      ? rawCode
      : "UNKNOWN";
  const message =
    value && "message" in value && typeof value.message === "string"
      ? value.message
      : "";
  if (
    code === "53300" ||
    (code === "XX000" &&
      /MaxClientsInSessionMode|MaxClientsReached|max client connections|max clients reached|too many clients|too many connections|remaining connection slots/i.test(
        message,
      ))
  )
    return {
      code,
      reason: "database_client_limit",
      responseCode: "DATABASE_CONNECTION_LIMIT",
      retryAfterSeconds: 1,
    };
  if (code === "XX000" && /tenant or user not found/i.test(message))
    return {
      code,
      reason: "database_pooler_tenant_not_found",
      responseCode: "DATABASE_POOLER_CONFIGURATION",
      retryAfterSeconds: undefined,
    };
  if (
    code === "XX000" &&
    /pldbgapi2|cannot find parent statement.*call stack|statement call stack is broken/i.test(
      message,
    )
  )
    return {
      code,
      reason: "database_plpgsql_tracker_error",
      responseCode: "DATABASE_INTERNAL_ERROR",
      retryAfterSeconds: undefined,
    };
  if (
    code === "XX000" &&
    /circuit breaker open|query_wait_timeout|dbhandler exited|unable to establish.*connection|database.*not available/i.test(
      message,
    )
  )
    return {
      code,
      reason: "database_pooler_upstream_unavailable",
      responseCode: "DATABASE_UNAVAILABLE",
      retryAfterSeconds: 1,
    };
  if (
    [
      "ECONNRESET",
      "ECONNREFUSED",
      "ETIMEDOUT",
      "ENOTFOUND",
      "57P01",
      "57P03",
    ].includes(code) ||
    /timeout exceeded when trying to connect|connection terminated unexpectedly|connection terminated due to connection timeout/i.test(
      message,
    )
  )
    return {
      code,
      reason: "database_connection_unavailable",
      responseCode: "DATABASE_CONNECTION_FAILED",
      retryAfterSeconds: 1,
    };
  return {
    code,
    reason:
      code === "XX000"
        ? "database_internal_error_unclassified"
        : "unclassified",
    responseCode: undefined,
    retryAfterSeconds: undefined,
  };
}

const reported = new WeakSet<object>();
export function logDatabaseFailure(
  error: unknown,
  phase: "request" | "pool-acquire" | "pool-idle",
  pool?: DatabasePoolSnapshot,
) {
  if (error !== null && typeof error === "object") {
    if (reported.has(error)) return;
    reported.add(error);
  }
  const details = databaseErrorDetails(error);
  console.error("Request failed", {
    name:
      error instanceof Error && /^[A-Za-z0-9_.-]{1,80}$/.test(error.name)
        ? error.name
        : "Error",
    code: details.code,
    reason: details.reason,
    phase,
    ...(pool ? { pool } : {}),
  });
}
