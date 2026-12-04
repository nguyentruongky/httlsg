import { z } from "zod";

export const ExternalBallotSchema = z.object({
  receiptId: z.string().regex(/^(online:[0-9a-f-]{36}|paper:\d+)$/),
  source: z.enum(["online", "paper"]),
  roundId: z.number().int().positive(),
  candidateIds: z.array(z.number().int().positive()),
  status: z.enum(["valid", "invalid", "void"]),
  invalidReason: z.enum(["blank", "over_limit", "manual"]).nullable(),
});
export type ExternalBallot = z.infer<typeof ExternalBallotSchema>;
export const ExternalAuditStatusSchema = z.object({
  ingestConfigured: z.boolean(),
  queryConfigured: z.boolean(),
  pending: z.number().int().nonnegative(),
  failed: z.number().int().nonnegative(),
  delivered: z.number().int().nonnegative(),
  oldestPendingAt: z.string().nullable(),
  lastDeliveredAt: z.string().nullable(),
});
export type ExternalAuditStatus = z.infer<typeof ExternalAuditStatusSchema>;
export const ExternalAuditReportSchema = z.object({
  checkedAt: z.string(),
  matches: z.boolean(),
  final: z.boolean(),
  status: ExternalAuditStatusSchema,
  server: z.object({
    received: z.number(),
    voided: z.number(),
    valid: z.number(),
  }),
  external: z.object({
    received: z.number(),
    voided: z.number(),
    valid: z.number(),
  }),
  missingExternal: z.array(z.string()),
  missingServer: z.array(z.string()),
  conflicting: z.array(z.string()),
  orphanVoids: z.array(z.string()),
  candidateTotals: z.array(
    z.object({
      candidateId: z.number(),
      server: z.number(),
      external: z.number(),
    }),
  ),
  candidateDifferences: z.array(
    z.object({
      candidateId: z.number(),
      server: z.number(),
      external: z.number(),
    }),
  ),
  historicalBallots: z.number(),
});
export type ExternalAuditReport = z.infer<typeof ExternalAuditReportSchema>;
