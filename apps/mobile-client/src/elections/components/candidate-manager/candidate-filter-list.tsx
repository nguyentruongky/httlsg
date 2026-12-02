import { Avatar } from "@org/ui";

interface FilterMember {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  departments?: string[];
}

interface CandidateFilterListProps {
  results: FilterMember[];
  loading: boolean;
  disabled: boolean;
  selectedIds: Set<string>;
  onSelect: (id: string) => void;
}

export function CandidateFilterList({
  results,
  loading,
  disabled,
  selectedIds,
  onSelect,
}: CandidateFilterListProps) {
  if (loading) {
    return (
      <div className="rounded-lg border-2 border-[#cfd2c9] bg-white p-8 text-center">
        <p className="text-sm text-muted-foreground">Đang tải danh sách…</p>
      </div>
    );
  }
  return (
    <div className="rounded-lg border-2 border-[#cfd2c9] bg-white">
      <div className="flex items-center justify-between p-4 border-b bg-[#f8f7f3]">
        <div>
          <h3 className="text-lg font-semibold text-[#1c1b18]">
            {selectedIds.size > 0
              ? `Đã chọn ${selectedIds.size} người`
              : `Kết quả lọc (${results.length})`}
          </h3>
        </div>
      </div>
      {results.length === 0 && (
        <p className="p-6 text-center text-sm text-muted-foreground">
          Không tìm thấy thành viên phù hợp.
        </p>
      )}
      <div className="divide-y overflow-hidden rounded-b-2xl border-t-0">
        {results.map((m) => {
          const checked = selectedIds.has(m.id);
          return (
            <button
              type="button"
              key={m.id}
              disabled={disabled}
              aria-pressed={checked}
              aria-label={checked ? `Bỏ chọn ${m.name}` : `Chọn ${m.name}`}
              className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => onSelect(m.id)}
            >
              <span className="relative shrink-0">
                <Avatar
                  name={m.name}
                  variant="member"
                  className="size-9 shrink-0"
                />
                {checked && (
                  <span className="absolute inset-0 flex items-center justify-center rounded-full bg-primary text-primary-foreground">
                    ✓
                  </span>
                )}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{m.name}</p>
                <p className="text-xs text-[#6b6963] truncate">
                  {m.departments?.length && `${m.departments.join(", ")}`}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
