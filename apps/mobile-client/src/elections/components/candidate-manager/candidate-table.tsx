import { LoadingView } from "@org/ui";
import type { Row } from "./types";
import { CandidateRow } from "./candidate-row";
import { useCandidateReordering } from "./use-candidate-reordering";
import type { CandidateDropPosition } from "./candidate-order";

interface CandidateTableProps {
  rows: Row[];
  shown: Row[];
  loading: boolean;
  readOnly: boolean;
  busy: boolean;
  columns: string[];
  onUpdate: (key: string, patch: Partial<Row>) => void;
  onRemove: (row: Row) => void;
  onReorderingChange: (moving: boolean) => void;
  onReorder: (
    source: string,
    target: string,
    position: CandidateDropPosition,
  ) => void;
}

export function CandidateTable({
  rows,
  shown,
  loading,
  readOnly,
  busy,
  columns,
  onUpdate,
  onRemove,
  onReorder,
  onReorderingChange,
}: CandidateTableProps) {
  const { activeKey, drop, announcement, rowProps } = useCandidateReordering({
    keys: shown.map((row) => row.key),
    disabled: readOnly || busy || loading,
    onReorder,
    onReorderingChange,
  });
  const colSpan = 4 + columns.length;
  return (
    <div
      className="min-w-0 max-w-full overflow-x-auto rounded-lg border-2 border-[#cfd2c9] bg-white"
      role="region"
      aria-label="Danh sách ứng viên"
      tabIndex={0}
    >
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <table className="w-full min-w-160 border-collapse text-left text-sm">
        <thead className="sm:sticky sm:top-0 z-10 bg-muted">
          <tr>
            {[
              "STT",
              "Họ và tên",
              ...columns,
              "Ban ngành/Ban hát lễ",
              "Thao tác",
            ].map((h, i) => (
              <th
                key={`${h}:${i}`}
                className="whitespace-nowrap border-b border-r px-3 py-3 font-medium"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={colSpan} className="p-6 text-center">
                <LoadingView
                  message="Đang tải danh sách…"
                  className="min-h-48"
                />
              </td>
            </tr>
          ) : (
            shown.map((row, index) => (
              <CandidateRow
                key={row.key}
                row={row}
                index={index}
                readOnly={readOnly}
                busy={busy}
                columns={columns}
                onUpdate={onUpdate}
                onRemove={onRemove}
                reorderRow={rowProps(row.key)}
                dragging={activeKey === row.key}
                dropPosition={drop?.key === row.key ? drop.position : undefined}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
