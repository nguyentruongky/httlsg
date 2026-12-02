import { Button, Input } from "@org/ui";
import type { Row } from "./types";

interface CandidateRowProps {
  row: Row;
  index: number;
  readOnly: boolean;
  busy: boolean;
  columns: string[];
  onUpdate: (key: string, patch: Partial<Row>) => void;
  onRemove: (row: Row) => void;
}

export function CandidateRow({
  row,
  index,
  readOnly,
  busy,
  columns,
  onUpdate,
  onRemove,
}: CandidateRowProps) {
  return (
    <tr key={row.key} className="even:bg-muted/30">
      <td className="border-b border-r px-3 text-muted-foreground">
        {index + 1}
      </td>
      <td className="min-w-64 border-b border-r px-3 py-2">
        {readOnly ? (
          <span className="block text-sm font-medium">{row.full_name}</span>
        ) : (
          <Input
            aria-label={`Họ và tên ứng viên ${index + 1}`}
            disabled={busy}
            value={row.full_name}
            onChange={(event) =>
              onUpdate(row.key, { full_name: event.target.value })
            }
            className="min-h-11 border-transparent bg-transparent shadow-none"
          />
        )}
      </td>
      {columns.map((column) => (
        <td key={column} className="min-w-40 border-b border-r p-1">
          <Input
            aria-label={`${column}: ${row.full_name}`}
            disabled={readOnly || busy}
            value={String(row.extra[column] ?? "")}
            onChange={(e) =>
              onUpdate(row.key, {
                extra: { ...row.extra, [column]: e.target.value },
              })
            }
            className="min-h-11 border-transparent bg-transparent shadow-none"
          />
        </td>
      ))}
      <td className="border-b border-r p-1">
        {row.departments.length > 0 ? (
          <span className="text-sm text-muted-foreground">
            {row.departments.join(", ")}
          </span>
        ) : (
          <span className="text-muted-foreground">Chưa có ban ngành</span>
        )}
      </td>
      <td className="border-b p-1">
        <Button
          variant="ghost"
          disabled={readOnly || busy}
          aria-label={`Xóa ${row.full_name || "ứng viên mới"}`}
          onClick={() => onRemove(row)}
        >
          Xóa
        </Button>
      </td>
    </tr>
  );
}
