import { Users, Upload, Download } from "lucide-react";
import { Button } from "@org/ui";

interface CandidateEmptyStateProps {
  readOnly: boolean;
  busy: boolean;
  loading: boolean;
  onImportExcelClick: () => void;
  onDownloadTemplateClick: () => void;
  onOpenFilter: () => void;
}

export function CandidateEmptyState({
  readOnly,
  busy,
  loading,
  onImportExcelClick,
  onDownloadTemplateClick,
  onOpenFilter,
}: CandidateEmptyStateProps) {
  return (
    <div className="rounded-lg border-2 border-[#cfd2c9] bg-white p-8 text-center">
      <div className="mx-auto w-16 h-16 rounded-full bg-[#edf4ed] flex items-center justify-center mb-4">
        <Users size={32} className="text-[#215e3d]" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#1c1b18] mb-2">
        Chưa có ứng viên
      </h3>
      <p className="text-sm text-[#6b6963] mb-6">
        Thêm ứng viên bằng cách nhập từ tệp Excel hoặc chọn từ danh sách thành
        viên.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          variant="outline"
          disabled={readOnly || busy || loading}
          onClick={onImportExcelClick}
          className="min-w-45 gap-2"
        >
          <Upload size={18} />
          Nhập từ Excel
        </Button>
        <Button
          variant="outline"
          disabled={readOnly || busy || loading}
          onClick={onDownloadTemplateClick}
          className="min-w-45 gap-2"
        >
          <Download size={18} />
          Tải mẫu CSV
        </Button>
        <Button
          variant="outline"
          disabled={readOnly || busy || loading}
          onClick={onOpenFilter}
          className="min-w-45 gap-2"
        >
          <Users size={18} />
          Chọn từ danh sách
        </Button>
      </div>
    </div>
  );
}
