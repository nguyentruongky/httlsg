import type { Row } from "./types";

export type CandidateDropPosition = "before" | "after";

export function candidateInsertionIndex(
  keys: string[],
  sourceKey: string,
  targetKey: string,
  position: CandidateDropPosition,
): number {
  const source = keys.indexOf(sourceKey);
  const target = keys.indexOf(targetKey);
  if (source < 0 || target < 0) return -1;
  const boundary = target + (position === "after" ? 1 : 0);
  return boundary - (source < boundary ? 1 : 0);
}

export function reorderCandidateRows(
  rows: Row[],
  sourceKey: string,
  targetKey: string,
  position: CandidateDropPosition,
): Row[] {
  const source = rows.findIndex((row) => row.key === sourceKey);
  const insertion = candidateInsertionIndex(
    rows.map((row) => row.key),
    sourceKey,
    targetKey,
    position,
  );
  if (source < 0 || insertion < 0 || insertion === source) return rows;
  const reordered = [...rows];
  const [row] = reordered.splice(source, 1);
  reordered.splice(insertion, 0, row);
  return reordered;
}
