import {
  PublicElectionDeviceSchema,
  PublicEntryLocationSchema,
  type PublicElectionDevice,
} from "@org/core";
export class PublicElectionError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
    public data?: { lockedUntil?: string | null; retryAfterSeconds?: number },
  ) {
    super(message);
  }
}
export function isRetryablePublicError(error: unknown) {
  return (
    error instanceof PublicElectionError &&
    ([
      "NETWORK_FAILURE",
      "NETWORK_TIMEOUT",
      "INVALID_RESPONSE",
      "PUBLIC_BUSY",
      "DATABASE_CONNECTION_FAILED",
      "DATABASE_CONNECTION_LIMIT",
      "DATABASE_UNAVAILABLE",
      "SERVICE_UNAVAILABLE",
    ].includes(error.code ?? "") ||
      (error.code === "PUBLIC_RATE_LIMITED" &&
        (error.data?.retryAfterSeconds ?? 60) <= 5) ||
      [502, 504].includes(error.status))
  );
}

export function publicRetryDelay(error: unknown, attempt: number) {
  const retryAfter =
    error instanceof PublicElectionError
      ? (error.data?.retryAfterSeconds ?? 0) * 1000
      : 0;
  return (
    Math.max(retryAfter, Math.min(4000, 250 * 2 ** attempt)) +
    Math.random() * 500
  );
}

export function waitForPublicRetry(milliseconds: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
      reject(new DOMException("Đã hủy yêu cầu.", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      resolve();
    }, milliseconds);
    signal?.addEventListener("abort", abort, { once: true });
    if (signal?.aborted) abort();
  });
}

async function performPublicElectionRequest<T>(
  path: string,
  input?: unknown,
  signal?: AbortSignal,
  timeoutMs = 15000,
): Promise<T> {
  const controller = new AbortController();
  let timedOut = false;
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  else signal?.addEventListener("abort", abort, { once: true });
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  try {
    const response = await fetch(`/api/public/elections/${path}`, {
      method: input === undefined ? "GET" : "POST",
      credentials: "same-origin",
      cache: "no-store",
      signal: controller.signal,
      headers:
        input === undefined
          ? path === "device"
            ? { "X-Church-CSRF": "1" }
            : undefined
          : { "Content-Type": "application/json", "X-Church-CSRF": "1" },
      body: input === undefined ? undefined : JSON.stringify(input),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok)
      throw new PublicElectionError(
        data?.message ?? "Không thể kết nối phiên bầu cử. Vui lòng thử lại.",
        response.status,
        data?.code,
        {
          ...data?.data,
          retryAfterSeconds:
            Number(response.headers.get("Retry-After")) ||
            data?.data?.retryAfterSeconds,
        },
      );
    if (!data)
      throw new PublicElectionError(
        "Phản hồi phiên bầu cử không hợp lệ. Vui lòng thử lại.",
        503,
        "INVALID_RESPONSE",
      );
    return data;
  } catch (error) {
    if (signal?.aborted) throw error;
    if (timedOut)
      throw new PublicElectionError(
        "Kết nối quá lâu. Vui lòng kiểm tra mạng và tải lại trạng thái phiếu trước khi gửi lại.",
        408,
        "NETWORK_TIMEOUT",
      );
    if (error instanceof PublicElectionError) throw error;
    throw new PublicElectionError(
      "Không thể kết nối máy chủ. Lựa chọn của bạn vẫn được giữ; vui lòng kiểm tra mạng.",
      0,
      "NETWORK_FAILURE",
    );
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}

async function retryPublicElectionRequest<T>(
  path: string,
  input?: unknown,
  signal?: AbortSignal,
) {
  const deadline = Date.now() + 30000;
  // Location writes rotate a nonce. Their caller refreshes the challenge before
  // retrying; other writes here have durable, idempotent identities.
  const hasOverride =
    input !== null &&
    typeof input === "object" &&
    "locationOverrideSecret" in input;
  const retryableOperation =
    !hasOverride &&
    (input === undefined ||
      path === "join" ||
      path.endsWith("/votes") ||
      path.endsWith("/connection"));
  for (let attempt = 0; ; attempt++) {
    try {
      return await performPublicElectionRequest<T>(
        path,
        input,
        signal,
        Math.max(1, Math.min(15000, deadline - Date.now())),
      );
    } catch (error) {
      if (
        signal?.aborted ||
        !retryableOperation ||
        !isRetryablePublicError(error) ||
        attempt >= 7
      )
        throw error;
      const delay = publicRetryDelay(error, attempt);
      if (Date.now() + delay >= deadline) throw error;
      await waitForPublicRetry(delay, signal);
    }
  }
}

let deviceReady = false;
let initializingDevice: Promise<void> | undefined;
/** Establish the HttpOnly device cookie before OTP validation, shared across tabs. */
export async function publicElectionRequest<T>(
  path: string,
  input?: unknown,
  signal?: AbortSignal,
): Promise<T> {
  if (path !== "join" && path !== "device" && path !== "entry-location")
    return retryPublicElectionRequest<T>(path, input, signal);
  const join = async () => {
    if (path === "device") {
      const value = await retryPublicElectionRequest<T>(path, input, signal);
      deviceReady = true;
      return value;
    }
    if (!deviceReady) {
      initializingDevice ??= retryPublicElectionRequest<PublicElectionDevice>(
        "device",
        undefined,
        signal,
      )
        .then(() => {
          deviceReady = true;
        })
        .finally(() => {
          initializingDevice = undefined;
        });
      await initializingDevice;
    }
    return retryPublicElectionRequest<T>(path, input, signal);
  };
  // Serialize first entry across tabs so concurrent joins use the same cookie.
  if (navigator.locks?.request)
    return navigator.locks.request(
      "church-public-election-join",
      { signal },
      join,
    );
  return join();
}

export async function readPublicEntryLocation(
  locationOverrideSecret?: string,
  signal?: AbortSignal,
) {
  const result = PublicEntryLocationSchema.safeParse(
    await publicElectionRequest(
      "entry-location",
      { locationOverrideSecret },
      signal,
    ),
  );
  if (!result.success)
    throw new PublicElectionError(
      "Không thể kiểm tra khu vực kết nối. Vui lòng thử lại.",
      503,
      "INVALID_RESPONSE",
    );
  return result.data;
}

export const publicErrorMessage = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "Không thể xử lý yêu cầu. Vui lòng thử lại.";

export async function readPublicElectionDevice(
  signal?: AbortSignal,
): Promise<PublicElectionDevice> {
  const result = PublicElectionDeviceSchema.safeParse(
    await publicElectionRequest<unknown>("device", undefined, signal),
  );
  if (!result.success)
    throw new PublicElectionError(
      "Không thể đọc trạng thái khóa. Vui lòng thử lại.",
      503,
      "INVALID_RESPONSE",
    );
  return result.data;
}
