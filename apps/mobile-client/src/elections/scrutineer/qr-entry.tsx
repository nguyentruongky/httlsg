"use client";
import { useState, useCallback, useEffect } from "react";
import { ScrutineerQrScanner } from "./qr-scanner";
import { TicketEntry } from "./ticket-entry";
import { Button } from "@org/ui";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useToast } from "@org/ui";
import { canCheckElection } from "@org/core";
import { useTicketEntry, type EntryProps } from "./use-ticket-entry";
import { entryPanel } from "./styles";
import { BallotActions } from "./ballot-actions";
import { verifyScrutineerOtp } from "./otp-api";
export function ScrutineerQrEntry(props: EntryProps) {
  const { round, user, run } = props;
  const { toast } = useToast();
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const [showScanner, setShowScanner] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const entry = useTicketEntry(props);
  const handleScan = useCallback(
    async (raw: string, signal: AbortSignal) => {
      const { code } = await verifyScrutineerOtp(round.id, raw, signal);
      if (signal.aborted) return;
      setScannedCode(code);
      setShowScanner(false);
    },
    [round.id],
  );
  const handleBackToScanner = useCallback(() => {
    setScannedCode(null);
    setShowScanner(true);
    entry.selected.forEach((id) => entry.toggle(id));
    entry.changeQuery("");
    entry.setHint("");
  }, [entry]);
  const needsTeam = props.electionType !== "department";
  const disabled =
    entry.saving ||
    !entry.ready ||
    (needsTeam && !entry.round.assignment?.team_id) ||
    !canCheckElection(entry.round);
  const selectedCandidates = entry.selected.flatMap((id) => {
    const candidate = entry.candidates.find((item) => item.id === id);
    return candidate ? [candidate] : [];
  });
  const handleSave = useCallback(async () => {
    if (submitting || disabled) return;
    setSubmitting(true);
    try {
      await entry.save();
      toast({
        title: "Đã lưu phiếu",
        description: `Mã phiếu: ${scannedCode}. Đang chuyển về quét mã tiếp theo...`,
      });
      entry.selected.forEach((id) => entry.toggle(id));
      entry.changeQuery("");
      entry.setHint("");
      setScannedCode(null);
      setShowScanner(true);
    } finally {
      setSubmitting(false);
    }
  }, [submitting, disabled, entry, scannedCode, toast]);
  const handleBlank = useCallback(async () => {
    if (submitting || disabled) return;
    setSubmitting(true);
    try {
      await entry.requestBlank();
      toast({
        title: "Đã lưu phiếu trắng",
        description: `Mã phiếu: ${scannedCode}. Đang chuyển về quét mã tiếp theo...`,
      });
      entry.selected.forEach((id) => entry.toggle(id));
      entry.changeQuery("");
      entry.setHint("");
      setScannedCode(null);
      setShowScanner(true);
    } finally {
      setSubmitting(false);
    }
  }, [submitting, disabled, entry, scannedCode, toast]);
  const handleInvalid = useCallback(async () => {
    if (submitting || disabled) return;
    setSubmitting(true);
    try {
      await entry.requestInvalid();
      toast({
        title: "Đã lưu phiếu bất hợp lệ",
        description: `Mã phiếu: ${scannedCode}. Đang chuyển về quét mã tiếp theo...`,
      });
      entry.selected.forEach((id) => entry.toggle(id));
      entry.changeQuery("");
      entry.setHint("");
      setScannedCode(null);
      setShowScanner(true);
    } finally {
      setSubmitting(false);
    }
  }, [submitting, disabled, entry, scannedCode, toast]);
  if (showScanner) {
    return (
      <section
        className="flex h-[calc(100dvh-var(--offline-banner-height)-6.5rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] min-h-0 flex-col rounded-2xl bg-stone-100 lg:h-auto lg:flex-1"
        aria-label="Quét mã QR phiếu bầu"
      >
        {!canCheckElection(round) && (
          <p role="alert" className="rounded-xl bg-amber-50 p-4 text-amber-900">
            Chưa đến giai đoạn kiểm phiếu thủ công hoặc bầu cử đã đóng.
          </p>
        )}
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center p-3">
          <ScrutineerQrScanner onScan={handleScan} disabled={disabled} />
        </div>
      </section>
    );
  }
  return (
    <section
      className={`${entryPanel} flex min-h-0 flex-col gap-5 sm:gap-6 lg:flex-1`}
      aria-label="Nhập phiếu từ mã QR"
    >
      {!canCheckElection(round) && (
        <p role="alert" className="rounded-xl bg-amber-50 p-4 text-amber-900">
          Chưa đến giai đoạn kiểm phiếu thủ công hoặc bầu cử đã đóng.
        </p>
      )}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 rounded-xl bg-[#f8f7f3] border border-[#e4e2da] px-4 py-3">
        <Button
          type="button"
          variant="ghost"
          className="gap-2 px-2 py-1.5 text-[#77756d] hover:text-[#20211d]"
          onClick={handleBackToScanner}
          disabled={submitting}
        >
          <ArrowLeft size={18} />
          Quét lại
        </Button>
        <div className="flex-1 text-center">
          <p className="text-sm font-medium text-[#20211d]">
            Phiếu: <strong className="font-mono">{scannedCode}</strong>
          </p>
        </div>
        <div className="w-24" />
      </div>
      <div className="grid min-h-0 items-stretch gap-5 lg:flex-1 lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)] lg:gap-6">
        <section
          className={`${entryPanel} flex min-h-0 min-w-0 flex-col lg:overflow-hidden p-4 sm:p-6 lg:h-full`}
          aria-labelledby="found-candidates"
        >
          <header className="shrink-0 mb-2 flex items-center justify-between gap-3 border-b border-[#e4e2da] pb-5">
            <h2 id="found-candidates" className="text-xl font-bold">
              Ứng viên
            </h2>
          </header>
          <div className="min-h-0 flex-1 lg:overflow-y-auto lg:overscroll-contain">
            {entry.found.map((candidate, index) => {
              const checked = entry.selected.includes(candidate.id);
              return (
                <button
                  key={candidate.id}
                  type="button"
                  aria-pressed={checked}
                  disabled={disabled}
                  onClick={() => entry.toggle(candidate.id)}
                  className="flex min-h-17 w-full items-center gap-4 border-b border-[#eeece5] px-2 py-3 text-left last:border-b-0 hover:bg-[#f8f7f3] hover:rounded-2xl"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#e4e2da] bg-[#f8f7f3] text-base font-semibold tabular-nums text-[#60605a]">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-base font-medium sm:text-lg">
                    {candidate.full_name}
                  </span>
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full border ${
                      checked
                        ? "border-[#21633f] bg-[#21633f] text-white"
                        : "border-[#deddd5]"
                    }`}
                    aria-hidden="true"
                  >
                    {checked && <CheckCircle2 size={17} />}
                  </span>
                </button>
              );
            })}
            {!entry.found.length && (
              <p className="py-12 text-center text-[#77756d]">
                Không tìm thấy ứng viên phù hợp.
              </p>
            )}
          </div>
        </section>
        <section
          className={`${entryPanel} flex min-h-0 min-w-0 flex-col lg:overflow-hidden p-4 sm:p-6 lg:h-full`}
          aria-labelledby="ballot-preview"
        >
          <header className="shrink-0 flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e2da] pb-5">
            <h2
              id="ballot-preview"
              className="break-all font-mono text-sm font-bold sm:text-base"
            >
              Ứng viên đang chọn
            </h2>
            <strong className="tabular-nums">
              {selectedCandidates.length} / 10
            </strong>
          </header>
          {selectedCandidates.length > 10 && (
            <p
              role="alert"
              className="mt-4 shrink-0 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              Phiếu sẽ được lưu không hợp lệ vì chọn quá 10 ứng viên.
            </p>
          )}
          {!selectedCandidates.length ? (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center lg:overflow-y-auto px-2 py-6 text-center">
              <p className="text-lg text-[#60605a]">
                Chưa chọn ứng viên nào cho phiếu này
              </p>
            </div>
          ) : (
            <ul className="min-h-0 flex-1 divide-y divide-[#eeece5] lg:overflow-y-auto lg:overscroll-contain">
              {selectedCandidates.map((candidate) => (
                <li
                  key={candidate.id}
                  className="flex min-h-16 items-center gap-3 py-3"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#e4e2da] bg-[#f8f7f3] text-base font-semibold tabular-nums text-[#60605a]">
                    {candidate.candidate_no}
                  </span>
                  <span className="min-w-0 flex-1 font-medium">
                    {candidate.full_name}
                  </span>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => entry.toggle(candidate.id)}
                    aria-label={`Bỏ chọn ${candidate.full_name}`}
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg text-[#77756d] hover:bg-[#f8f7f3]"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <BallotActions
        count={selectedCandidates.length}
        disabled={disabled || submitting}
        saving={submitting}
        onBlank={handleBlank}
        onInvalid={handleInvalid}
        onSave={handleSave}
      />
    </section>
  );
}
