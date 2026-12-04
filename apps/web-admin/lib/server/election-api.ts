import { externalAuditAction } from "./election-external-audit/api";
import { scheduleExternalAuditDelivery } from "./election-external-audit/delivery";
import { z } from "zod";
import { withActor } from "./session";
import {
  assertOrigin,
  body,
  failure,
  json,
  HttpError,
  attachmentDisposition,
} from "./http";
import { electionDispatch, getRound } from "./elections";
import { electionReport } from "./election-reports";
import { reconcileElectionBackup } from "./election-backup";
import { downloadCandidateTemplate } from "./election-candidates";
export async function electionApi(request: Request, path: string[]) {
  try {
    const route = path.join("/");
    const getRoute =
      /^(elections(?:\/\d+(?:\/(?:audit|external-audit|candidates|template|candidate-search|scrutineers|public-session|public-otps))?)?|rounds\/assigned|rounds\/\d+\/(?:candidates|tickets|results(?:\/export)?|my-report|team-report))$/.test(
        route,
      );
    const postRoute =
      /^(elections(?:\/\d+\/(?:candidates(?:\/import)?|scrutineers|public-session|public-otps|counted-ballots|rounds|archive|backup|external-audit|edit|delete))?|rounds\/\d+\/(?:tickets|verify-otp|heartbeat|configure|start|manual-checking|stop|reopen|prepare-next)|tickets\/\d+\/void|tickets\/online\/[0-9a-fA-F-]+\/void)$/.test(
        route,
      );
    const putRoute = /^elections\/\d+\/candidates$/.test(route);
    if (
      (request.method === "GET" && !getRoute) ||
      (request.method === "POST" && !postRoute) ||
      (request.method === "PUT" && !putRoute)
    )
      throw new HttpError(405, "Phương thức không hỗ trợ cho chức năng này.");
    if (!["GET", "POST", "PUT"].includes(request.method))
      throw new HttpError(405, "Phương thức không hỗ trợ.");
    const write = request.method === "POST" || request.method === "PUT";
    if (write) {
      assertOrigin(request);
      if (request.headers.get("X-Church-CSRF") !== "1")
        throw new HttpError(403, "Thiếu xác thực CSRF.");
    }
    const input = write
      ? await body(request, 15000000)
      : Object.fromEntries(new URL(request.url).searchParams);
    if (path[0] === "elections" && path[2] === "external-audit")
      return json(await externalAuditAction(request, path[1], input, write));
    const value = await withActor(
      request,
      async (db, actor) => {
        const [resource, rawId, action, operation] = path;
        if (
          resource === "tickets" &&
          rawId === "online" &&
          operation === "void" &&
          write
        ) {
          const { voidOnlineTicket } = await import("./election-online-void");
          return voidOnlineTicket(db, actor, action, input, request);
        }
        if (resource === "elections" && action === "backup" && write)
          return reconcileElectionBackup(
            db,
            actor,
            Number(rawId),
            input,
            request,
          );
        if (
          resource === "elections" &&
          action === "candidates" &&
          path[3] === "template" &&
          !write
        )
          return downloadCandidateTemplate(
            db,
            actor,
            z.coerce.number().int().positive().parse(rawId),
          );
        if (resource === "rounds" && action === "team-report" && !write) {
          const format = z.enum(["xlsx", "docx", "html"]).parse(input.format);
          const round = await getRound(
            db,
            actor,
            z.coerce.number().int().positive().parse(rawId),
            false,
            false,
          );
          const { electionTeamExportData } =
            await import("./election-team-export-data");
          const data = await electionTeamExportData(db, actor, round);
          const bytes =
            format === "html"
              ? Buffer.from(
                  (await import("./election-team-print")).electionTeamPrint(
                    data,
                  ),
                  "utf8",
                )
              : format === "xlsx"
                ? await (
                    await import("./election-team-excel")
                  ).electionTeamExcel(data)
                : await (
                    await import("./election-team-word")
                  ).electionTeamWord(data);
          const { electionLog } = await import("./elections");
          await electionLog(
            db,
            actor,
            round.election_id,
            round.id,
            "team_document_exported",
            { teamId: data.teamId, format, tickets: data.stats.received },
            request,
          );
          return {
            bytes,
            format,
            filename: `E${data.electionId}_T${data.teamId}_${format === "xlsx" ? "ket-qua" : "bien-ban"}.${format}`,
          };
        }
        if (
          resource === "rounds" &&
          (action === "my-report" ||
            (action === "results" && operation === "export"))
        ) {
          const round = await getRound(
            db,
            actor,
            z.coerce.number().int().positive().parse(rawId),
            action !== "my-report",
            false,
          );
          const format =
            action === "my-report" ? "pdf" : String(input.format ?? "pdf");
          if (
            action === "results" &&
            format === "xlsx" &&
            round.status !== "closed"
          )
            throw new HttpError(
              409,
              "Chỉ có thể xuất Excel sau khi kết thúc cuộc bầu cử.",
            );
          return {
            bytes: await electionReport(
              db,
              actor,
              round,
              format,
              action === "my-report",
              request,
            ),
            format,
            filename: `E${round.election_id}_${action === "my-report" ? "my-report" : "results"}.${format}`,
          };
        }
        const url = new URL(request.url);
        if (url.searchParams.has("dryRun"))
          input.dryRun = url.searchParams.get("dryRun") !== "false";
        return electionDispatch(
          db,
          actor,
          path,
          request.method,
          input,
          request,
        );
      },
      false,
    );
    if (write) scheduleExternalAuditDelivery();
    if (value?.bytes)
      return new Response(new Uint8Array(value.bytes), {
        headers: {
          "Content-Type":
            value.format === "pdf"
              ? "application/pdf"
              : value.format === "html"
                ? "text/html; charset=utf-8"
                : value.format === "docx"
                  ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  : value.format === "csv"
                    ? "text/csv; charset=utf-8"
                    : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": attachmentDisposition(value.filename),
          "Cache-Control": "private, no-store",
        },
      });
    return json(value);
  } catch (error) {
    return failure(error);
  }
}
