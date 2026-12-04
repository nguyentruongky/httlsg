import { Button } from "@org/ui";
import {
  Upload as UploadIcon,
  Users as UsersIcon,
  Filter as FilterIcon,
} from "lucide-react";

interface CandidateToolbarProps {
  rowCount: number;
  autoSave: boolean;
  selectedCount: number;
  frozen: boolean;
  busy: boolean;
  loading: boolean;
  readOnly: boolean;
  dirty: boolean;
  filename: string;
  onImportExcelClick: () => void;
  onAdd: () => void;
  onSave: () => void;
  onFilter: () => void;
  filterMode: boolean;
  onShowCandidates: () => void;
  saving: boolean;
}

export function CandidateToolbar({
  rowCount,
  autoSave,
  selectedCount,
  frozen,
  busy,
  loading,
  readOnly,
  dirty,
  filename,
  onImportExcelClick,
  onAdd,
  onSave,
  onFilter,
  filterMode,
  onShowCandidates,
  saving,
}: CandidateToolbarProps) {
  return (
    <div className="space-y-4" aria-label="Danh sách ứng viên">
      <div className="flex min-w-0 flex-col items-start justify-between gap-3 lg:flex-row">
        <div>
          <h2 className="text-lg font-semibold">Danh sách ứng viên</h2>
          <p className="text-sm text-muted-foreground">{rowCount} ứng viên</p>
        </div>
        {(rowCount > 0 || filterMode) && (
          <div
            className="flex w-full min-w-0 max-w-full gap-2 overflow-x-auto p-1 [&>button]:shrink-0 [&>button]:whitespace-nowrap lg:w-auto"
            role="region"
            aria-label="Thao tác danh sách ứng viên"
            tabIndex={0}
          >
            <Button
              variant="outline"
              disabled={readOnly || busy || loading}
              onClick={onAdd}
            >
              <UsersIcon size={16} className="mr-1" />
              Thêm ứng viên
            </Button>
            <Button
              variant="outline"
              disabled={readOnly || busy || loading}
              onClick={onImportExcelClick}
            >
              <UploadIcon size={16} className="mr-1" />
              Nhập từ Excel
            </Button>
            <Button
              variant="outline"
              disabled={readOnly || busy || loading}
              onClick={onFilter}
            >
              <FilterIcon size={16} className="mr-1" />
              Lọc thành viên
            </Button>
            {filterMode && (
              <Button
                variant="outline"
                disabled={busy}
                onClick={onShowCandidates}
              >
                Xem danh sách ứng viên
              </Button>
            )}
            {!autoSave && selectedCount > 0 && (
              <Button
                disabled={readOnly || busy || loading || !dirty}
                onClick={onSave}
              >
                {saving ? "Đang xử lý…" : "Lưu danh sách"}
              </Button>
            )}
          </div>
        )}
      </div>
      {frozen && (
        <p className="rounded-lg bg-muted p-3 text-sm">
          Danh sách đã khóa vì có cuộc bầu cử đã mở. Bạn vẫn có thể xem toàn bộ
          ứng viên.
        </p>
      )}
      {filename && (
        <p className="text-sm">
          Đã nhập: {filename}.{" "}
          {autoSave
            ? "Danh sách sẽ được lưu tự động sau 3 giây."
            : "Kiểm tra các dòng bên dưới rồi chọn Lưu danh sách."}
        </p>
      )}
    </div>
  );
}
