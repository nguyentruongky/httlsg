import { scheduleExternalAuditDelivery } from "../election-external-audit/delivery";
import { publicRequestLocation } from "./request-location";
import { z } from "zod";
import { transaction } from "../db";
import { assertOrigin, body, failure, HttpError, json } from "../http";
import { measureRequest } from "../performance";
import {
  publicBrowserCredential,
  publicCredentialHash,
  publicVoterCookie,
  publicVoterCookieOptions,
  getDeviceIdentifier,
} from "./credentials";
import { publicElectionAction } from "./actions";
import {
  attemptPublicElectionJoin,
  getDeviceLockStatus,
} from "./join-security";
import { publicElectionConnection } from "./connection";
import { limitPublicElectionRequest } from "./rate-limits";
import { publicElectionBusy, withPublicElectionCapacity } from "./capacity";
import { publicEntryLocation } from "./entry-location";

export function publicElectionApi(request: Request, path: string[]) {
  return measureRequest(request, () => handlePublicElectionApi(request, path));
}

async function handlePublicElectionApi(request: Request, path: string[]) {
  const browser = publicBrowserCredential(request);
  const deviceId = getDeviceIdentifier(browser);
  const location = publicRequestLocation(request);
  let issueCookie = false;
  const respond = (response: ReturnType<typeof json>) => {
    if (issueCookie)
      response.cookies.set(
        publicVoterCookie(),
        browser,
        publicVoterCookieOptions,
      );
    return response;
  };
  try {
    const [id, action = ""] = path;
    const device =
      request.method === "GET" && id === "device" && path.length === 1;
    const lockStatus =
      request.method === "GET" &&
      id === "device" &&
      action === "lock-status" &&
      path.length === 2;
    const valid =
      device ||
      lockStatus ||
      (request.method === "POST" &&
        id === "entry-location" &&
        path.length === 1) ||
      (request.method === "POST" && id === "join" && path.length === 1) ||
      (z.uuid().safeParse(id).success &&
        path.length <= 2 &&
        ((request.method === "GET" && !action) ||
          (request.method === "POST" &&
            ["location", "votes", "connection"].includes(action))));
    if (!valid) throw new HttpError(404, "Không tìm thấy chức năng.");
    if (request.method === "POST") assertOrigin(request);
    if (request.method === "POST" || device) {
      if (
        request.headers.get("X-Church-CSRF") !== "1" ||
        request.headers.get("sec-fetch-site") === "cross-site"
      )
        throw new HttpError(403, "Nguồn yêu cầu không hợp lệ.");
    }
    issueCookie = device || id === "join" || id === "entry-location";
    const input = request.method === "POST" ? await body(request, 16384) : {};
    const value = await withPublicElectionCapacity(async () => {
      if (
        request.method === "POST" &&
        typeof input?.locationOverrideSecret === "string"
      )
        await limitPublicElectionRequest(
          publicCredentialHash("voter", browser),
          location.clientIp ?? "unknown",
          "override",
        );
      if (request.method === "POST")
        await limitPublicElectionRequest(
          publicCredentialHash("voter", browser),
          location.clientIp ?? "local",
          id === "join"
            ? "join"
            : action === "connection"
              ? "connection"
              : "write",
        );
      return transaction(async (db) => {
        // Keep a slow lock/query from occupying the entire public request pool.
        await db.query(
          "SET LOCAL lock_timeout='1500ms'; SET LOCAL statement_timeout='5000ms'",
        );
        if (device)
          return {
            ready: true,
            lockStatus: await getDeviceLockStatus(db, deviceId),
          };
        if (lockStatus) return getDeviceLockStatus(db, deviceId);
        if (id === "entry-location")
          return publicEntryLocation(db, browser, location, input);
        if (action === "connection")
          return publicElectionConnection(db, browser, id, input);
        if (id === "join")
          return attemptPublicElectionJoin(
            db,
            browser,
            input,
            deviceId,
            location.clientIp,
            location,
          );
        return publicElectionAction(
          db,
          browser,
          id,
          action,
          request.method,
          input,
          location,
        );
      });
    }, request.signal);
    if (request.method === "POST") scheduleExternalAuditDelivery();
    // Expected join errors are returned to commit counters and security logs.
    if (value instanceof HttpError) throw value;
    return respond(json(value));
  } catch (error) {
    const code = (error as { code?: string })?.code;
    const overloaded =
      ["55P03", "57014", "40P01", "40001", "53300"].includes(code ?? "") ||
      (error instanceof Error &&
        /timeout exceeded when trying to connect|connection terminated due to connection timeout/i.test(
          error.message,
        ));
    const mapped = overloaded
      ? publicElectionBusy()
      : code === "23505"
        ? new HttpError(
            409,
            "Yêu cầu đã được sử dụng. Vui lòng tải lại trạng thái phiếu.",
            "DUPLICATE_REQUEST",
          )
        : error;
    const response = failure(mapped);
    if (mapped instanceof HttpError && mapped.data?.retryAfterSeconds)
      response.headers.set(
        "Retry-After",
        String(mapped.data.retryAfterSeconds),
      );
    else if (
      mapped instanceof HttpError &&
      mapped.code === "OTP_LOCKED" &&
      mapped.data?.lockedUntil
    )
      response.headers.set(
        "Retry-After",
        String(
          Math.max(
            1,
            Math.ceil(
              (Date.parse(mapped.data.lockedUntil) - Date.now()) / 1000,
            ),
          ),
        ),
      );
    return respond(response);
  }
}
