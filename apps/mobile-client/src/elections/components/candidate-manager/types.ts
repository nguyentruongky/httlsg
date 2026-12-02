import { createRequestId } from "@org/core";

export type Row = {
  key: string;
  candidate_no: number | null;
  full_name: string;
  member_id: string | null;
  included: boolean;
  extra: Record<string, unknown>;
  departments: string[];
};

export const decorate = (rows: any[]): Row[] =>
  rows.map((row) => ({
    ...row,
    key: createRequestId(),
    member_id: row.member_id ?? null,
    included: row.included ?? true,
    extra: row.extra ?? {},
    departments: Array.isArray(row.departments) ? row.departments : [],
  }));

export const filteredExtraColumns = (rows: Row[]): string[] =>
  [...new Set(rows.flatMap((r) => Object.keys(r.extra)))].filter(
    (c) => c !== "Area" && c !== "Location",
  );
