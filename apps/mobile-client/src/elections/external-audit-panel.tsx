import { Button } from "@org/ui";
import { useExternalAudit } from "./hooks/use-external-audit";
import { downloadElectionFile } from "./local-election";

export function ExternalAuditPanel({ electionId }: { electionId: number }) {
  const { enabled, status, delivery, reconciliation } =
    useExternalAudit(electionId);
  if (!enabled) return null;
  const data = status.data;
  const report = reconciliation.data;
  const busy = delivery.isPending || reconciliation.isPending;
  const error = status.error ?? delivery.error ?? reconciliation.error;
  return (
    <section className="space-y-3 rounded-xl border bg-card p-4 text-card-foreground">
      <h3 className="font-semibold">Nhật ký độc lập · Axiom</h3>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error instanceof Error
            ? error.message
            : "Không thể tải nhật ký độc lập."}
        </p>
      )}
      {!data ? (
        <p className="text-sm">Đang tải trạng thái…</p>
      ) : (
        <>
          {(!data.ingestConfigured || !data.queryConfigured) && (
            <p className="text-sm text-muted-foreground">
              Cần cấu hình Axiom trên máy chủ để gửi và đối chiếu nhật ký. Sự
              kiện vẫn được giữ trong hàng đợi.
            </p>
          )}
          <p className="text-sm" role="status">
            {data.delivered} đã gửi · {data.pending} chờ gửi · {data.failed}{" "}
            đang chờ thử lại
          </p>
          <p className="text-xs text-muted-foreground">
            Bao gồm nhật ký OTP toàn hệ thống. Không gửi mã OTP, tên người bầu,
            cookie hay tọa độ GPS.
          </p>
        </>
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          disabled={busy || status.isFetching}
          onClick={() => void status.refetch()}
        >
          Cập nhật
        </Button>
        <Button
          variant="outline"
          disabled={busy || !data?.ingestConfigured}
          onClick={() => {
            reconciliation.reset();
            delivery.mutate();
          }}
        >
          Gửi nhật ký đang chờ
        </Button>
        <Button
          disabled={busy || !data?.queryConfigured}
          onClick={() => {
            delivery.reset();
            reconciliation.mutate();
          }}
        >
          {reconciliation.isPending ? "Đang đối chiếu…" : "Đối chiếu với Axiom"}
        </Button>
      </div>
      {report && (
        <div className="space-y-3 border-t pt-3" role="status">
          <p className="font-medium">
            {report.matches
              ? "Các bản ghi được đọc khớp nhau."
              : "Có chênh lệch cần kiểm tra."}
          </p>
          <p className="text-xs text-muted-foreground">
            Ảnh chụp lúc{" "}
            {new Date(report.checkedAt).toLocaleString("vi-VN", {
              timeZone: "Asia/Ho_Chi_Minh",
            })}
            .{" "}
            {report.final
              ? "Cuộc bầu cử đã đóng, dữ liệu ổn định và không còn nhật ký chờ gửi."
              : "Đối chiếu tạm thời: cuộc bầu cử còn mở, dữ liệu đang thay đổi hoặc còn nhật ký chờ gửi."}{" "}
            Kết quả có thể thay đổi sau thời điểm này.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  <th className="p-2">Nguồn</th>
                  <th className="p-2">Đã nhận</th>
                  <th className="p-2">Đã hủy</th>
                  <th className="p-2">Hợp lệ</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Máy chủ", totals: report.server },
                  { label: "Axiom", totals: report.external },
                ].map(({ label, totals }) => (
                  <tr key={label}>
                    <td className="p-2">{label}</td>
                    <td className="p-2">{totals.received}</td>
                    <td className="p-2">{totals.voided}</td>
                    <td className="p-2">{totals.valid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">
            Thiếu trên Axiom: {report.missingExternal.length} · Thiếu trên máy
            chủ: {report.missingServer.length} · Xung đột:{" "}
            {report.conflicting.length} · Hủy thiếu phiếu gốc:{" "}
            {report.orphanVoids.length} · Ứng viên lệch số phiếu:{" "}
            {report.candidateDifferences.length}
          </p>
          {report.candidateTotals.length > 0 && (
            <details>
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">
                Số phiếu từng ứng viên
              </summary>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr>
                      <th className="p-2">ID ứng viên</th>
                      <th className="p-2">Máy chủ</th>
                      <th className="p-2">Axiom</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.candidateTotals.map((row) => (
                      <tr key={row.candidateId}>
                        <td className="p-2">{row.candidateId}</td>
                        <td className="p-2">{row.server}</td>
                        <td className="p-2">{row.external}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          )}
          {report.historicalBallots > 0 && (
            <p className="text-xs text-muted-foreground">
              {report.historicalBallots} phiếu được sao chép từ dữ liệu có trước
              khi bật nhật ký độc lập.
            </p>
          )}
          <Button
            variant="outline"
            onClick={() =>
              downloadElectionFile(
                new Blob([JSON.stringify(report, null, 2)], {
                  type: "application/json",
                }),
                `E${electionId}_doi-chieu-axiom.json`,
              )
            }
          >
            Tải chi tiết đối chiếu
          </Button>
        </div>
      )}
    </section>
  );
}
