import { Dialog, Input } from "@org/ui";

interface AddResult {
  id: string;
  name: string;
  departments?: string[];
}

interface CandidateAddDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  search: string;
  onSearchChange: (value: string) => void;
  results: AddResult[];
  loading: boolean;
  busy: boolean;
  onSelect: (member: AddResult) => void;
}

export function CandidateAddDialog({
  open,
  onOpenChange,
  search,
  onSearchChange,
  results,
  loading,
  busy,
  onSelect,
}: CandidateAddDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Thêm ứng viên"
      description="Tìm kiếm và chọn thành viên để thêm vào danh sách ứng viên"
      className="-translate-y-60"
    >
      <Input
        aria-label="Tìm kiếm thành viên"
        placeholder="Tìm kiếm tên thành viên…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="mb-4"
      />
      {loading && (
        <p className="text-sm text-muted-foreground mb-4">Đang tìm kiếm…</p>
      )}
      <div className="max-h-56 overflow-y-auto border rounded-lg">
        <table className="w-full text-left text-sm">
          <tbody>
            {results.slice(0, 5).map((m) => (
              <tr
                key={m.id}
                onClick={() => {
                  onSelect(m);
                  onOpenChange(false);
                }}
                className="border-b hover:bg-accent cursor-pointer"
              >
                <td className="px-3 py-3">
                  <p className="font-medium">{m.name}</p>
                  {m.departments?.length && (
                    <p className="text-xs text-muted-foreground">
                      {m.departments.join(", ")}
                    </p>
                  )}
                </td>
                <td className="px-3 py-3 text-center">
                  <span className="text-xs text-primary font-medium">Chọn</span>
                </td>
              </tr>
            ))}
            {results.length === 0 && search.trim() !== "" && !loading && (
              <tr>
                <td
                  colSpan={2}
                  className="px-3 py-3 text-center text-muted-foreground"
                >
                  Không tìm thấy thành viên phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Dialog>
  );
}
