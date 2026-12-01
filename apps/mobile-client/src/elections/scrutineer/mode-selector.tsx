"use client";
import { Button } from "@org/ui";
import { QrCode, Keyboard, ArrowLeft } from "lucide-react";
export function ScrutineerModeSelector({
  onSelectMode,
  round,
}: {
  onSelectMode: (mode: "manual" | "qr") => void;
  round: { election_id: number; id: number; election_name: string };
}) {
  return (
    <section
      className="rounded-2xl border border-[#e4e2da] bg-white text-[#20211d] shadow-none p-6 sm:p-8"
      aria-labelledby="mode-selector-title"
    >
      <header className="text-center mb-8">
        <h1
          id="mode-selector-title"
          className="text-2xl font-bold text-[#20211d]"
        >
          Chọn chế độ nhập phiếu
        </h1>
        <p className="mt-2 text-[#77756d]">
          Bầu cử: {round.election_name} · #{round.election_id}
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        <Button
          variant="default"
          className="min-h-[140px] flex flex-col items-center justify-center gap-3 text-left rounded-2xl border-2 border-[#e4e2da] bg-white hover:border-[#21633f] hover:bg-[#f0fdf4] shadow-none"
          onClick={() => onSelectMode("manual")}
        >
          <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-[#21633f] text-white">
            <Keyboard size={28} />
          </div>
          <div className="text-center">
            <strong className="block text-lg font-semibold text-[#20211d]">
              Nhập tay
            </strong>
            <span className="text-sm text-[#77756d]">
              Tìm kiếm, lọc và chọn ứng viên thủ công
            </span>
          </div>
        </Button>
        <Button
          variant="default"
          className="min-h-[140px] flex flex-col items-center justify-center gap-3 text-left rounded-2xl border-2 border-[#e4e2da] bg-white hover:border-[#21633f] hover:bg-[#f0fdf4] shadow-none"
          onClick={() => onSelectMode("qr")}
        >
          <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-[#21633f] text-white">
            <QrCode size={28} />
          </div>
          <div className="text-center">
            <strong className="block text-lg font-semibold text-[#20211d]">
              Quét mã QR
            </strong>
            <span className="text-sm text-[#77756d]">
              Quét mã QR trên phiếu bầu để nhập nhanh
            </span>
          </div>
        </Button>
      </div>
    </section>
  );
}