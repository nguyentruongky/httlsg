import { z } from "zod";
import { withActor } from "../session";
import { requireElection } from "../elections";
import { HttpError } from "../http";
import { externalAuditStatus, externalBallotSnapshot } from "./repository";
import { auditUnavailable, readExternalBallots } from "./provider";
import { reconcileExternalBallots, snapshotIdentity } from "./reconciliation";
import { deliverExternalAudit } from "./delivery";

export async function externalAuditAction(
  request: Request,
  rawId: string,
  input: unknown,
  write: boolean,
) {
  const electionId = z.coerce.number().int().positive().parse(rawId);
  const action = write
    ? z
        .object({ action: z.enum(["deliver", "reconcile"]) })
        .strict()
        .parse(input).action
    : "status";
  const read = () =>
    withActor(
      request,
      async (db, actor) => {
        requireElection(actor, true);
        if (
          !(
            await db.query(
              "SELECT 1 FROM church.election_contests WHERE id=$1 AND deleted_at IS NULL",
              [electionId],
            )
          ).rowCount
        )
          throw new HttpError(404, "Không tìm thấy cuộc bầu cử.");
        return {
          status: await externalAuditStatus(db, electionId),
          snapshot:
            action === "reconcile"
              ? await externalBallotSnapshot(db, electionId)
              : null,
        };
      },
      false,
    );
  const before = await read();
  if (action === "status") return before.status;
  if (action === "deliver") {
    await deliverExternalAudit(electionId);
    return (await read()).status;
  }
  try {
    // All provider calls occur outside the authentication/database transaction.
    const events = await readExternalBallots(electionId);
    const after = await read();
    if (!before.snapshot || !after.snapshot) throw auditUnavailable();
    return reconcileExternalBallots(
      electionId,
      before.snapshot,
      after.status,
      events,
      snapshotIdentity(before.snapshot) === snapshotIdentity(after.snapshot),
    );
  } catch {
    throw auditUnavailable();
  }
}
