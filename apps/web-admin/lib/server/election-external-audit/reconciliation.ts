import { z } from "zod";
import {
  ExternalBallotSchema,
  type ExternalBallot,
  type ExternalAuditReport,
  type ExternalAuditStatus,
} from "@org/core";
import type { BallotSnapshot } from "./repository";

const Accepted = ExternalBallotSchema.extend({
  type: z.literal("ballot.accepted"),
  status: z.enum(["valid", "invalid"]),
  electionId: z.number().int().positive(),
  occurredAt: z.iso.datetime({ offset: true }),
  historical: z.boolean().optional(),
});
const Voided = z.object({
  type: z.literal("ballot.voided"),
  electionId: z.number().int().positive(),
  occurredAt: z.iso.datetime({ offset: true }),
  receiptId: z.string(),
  source: z.enum(["online", "paper"]),
  roundId: z.number().int().positive(),
});
const Event = z.discriminatedUnion("type", [Accepted, Voided]);
const normalized = (b: ExternalBallot) =>
  JSON.stringify({
    receiptId: b.receiptId,
    source: b.source,
    roundId: b.roundId,
    candidateIds: [...b.candidateIds].sort((a, c) => a - c),
    status: b.status,
    invalidReason: b.invalidReason,
  });
export function snapshotIdentity(snapshot: BallotSnapshot) {
  return JSON.stringify([
    snapshot.closed,
    snapshot.candidateIds,
    snapshot.ballots.map(normalized),
  ]);
}
function totals(ballots: ExternalBallot[]) {
  return {
    received: ballots.length,
    voided: ballots.filter((b) => b.status === "void").length,
    valid: ballots.filter((b) => b.status === "valid").length,
  };
}
function tally(ballots: ExternalBallot[]) {
  const counts = new Map<number, number>();
  for (const ballot of ballots)
    if (ballot.status === "valid")
      for (const id of ballot.candidateIds)
        counts.set(id, (counts.get(id) ?? 0) + 1);
  return counts;
}
/** No provider/network/database dependencies: compare independent records with current ballots. */
export function reconcileExternalBallots(
  electionId: number,
  snapshot: BallotSnapshot,
  status: ExternalAuditStatus,
  events: { id: string; records: string[] }[],
  stable: boolean,
): ExternalAuditReport {
  const external = new Map<string, ExternalBallot>();
  const voids = new Map<string, z.infer<typeof Voided>>();
  const conflicting = new Set<string>();
  let historicalBallots = 0;
  for (const event of events) {
    if (event.records.length !== 1) conflicting.add(`event:${event.id}`);
    for (const json of event.records) {
      const parsed = Event.parse(JSON.parse(json));
      if (parsed.electionId !== electionId)
        throw new Error("Invalid external election scope");
      if (parsed.type === "ballot.accepted") {
        if (external.has(parsed.receiptId)) conflicting.add(parsed.receiptId);
        external.set(parsed.receiptId, ExternalBallotSchema.parse(parsed));
        if (parsed.historical) historicalBallots++;
      } else {
        if (voids.has(parsed.receiptId)) conflicting.add(parsed.receiptId);
        voids.set(parsed.receiptId, parsed);
      }
    }
  }
  const orphanVoids: string[] = [];
  for (const [id, record] of voids) {
    const ballot = external.get(id);
    if (!ballot) orphanVoids.push(id);
    else {
      if (record.source !== ballot.source || record.roundId !== ballot.roundId)
        conflicting.add(id);
      ballot.status = "void";
    }
  }
  const server = new Map(snapshot.ballots.map((b) => [b.receiptId, b]));
  const missingExternal = [...server.keys()].filter((id) => !external.has(id));
  const missingServer = [...external.keys()].filter((id) => !server.has(id));
  for (const [id, ballot] of server) {
    const other = external.get(id);
    if (other && normalized(ballot) !== normalized(other)) conflicting.add(id);
  }
  const extBallots = [...external.values()];
  const serverCounts = tally(snapshot.ballots),
    externalCounts = tally(extBallots);
  const candidateTotals = [
    ...new Set([
      ...snapshot.candidateIds,
      ...serverCounts.keys(),
      ...externalCounts.keys(),
    ]),
  ]
    .sort((a, b) => a - b)
    .map((candidateId) => {
      const a = serverCounts.get(candidateId) ?? 0,
        b = externalCounts.get(candidateId) ?? 0;
      return { candidateId, server: a, external: b };
    });
  const candidateDifferences = candidateTotals.filter(
    (row) => row.server !== row.external,
  );
  return {
    checkedAt: snapshot.capturedAt,
    matches:
      !missingExternal.length &&
      !missingServer.length &&
      !conflicting.size &&
      !orphanVoids.length &&
      !candidateDifferences.length,
    final: snapshot.closed && stable && status.pending === 0,
    status,
    server: totals(snapshot.ballots),
    external: totals(extBallots),
    missingExternal,
    missingServer,
    conflicting: [...conflicting],
    orphanVoids,
    candidateTotals,
    candidateDifferences,
    historicalBallots,
  };
}
