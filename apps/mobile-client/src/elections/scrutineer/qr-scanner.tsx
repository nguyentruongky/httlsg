"use client";
import { useEffect, useRef, useState } from "react";
import { Button, Dialog, Input } from "@org/ui";
import {
  ELECTION_OTP_LENGTH,
  ELECTION_OTP_PATTERN,
  formatElectionOtpInput,
} from "@org/core";
export function ScrutineerQrScanner({
  onScan,
  disabled,
}: {
  onScan: (value: string, signal: AbortSignal) => Promise<void>;
  disabled: boolean;
}) {
  const [open, setOpen] = useState(true);
  const [manualCode, setManualCode] = useState("");
  const [showManualCode, setShowManualCode] = useState(false);
  const [verificationError, setVerificationError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const verification = useRef<AbortController | null>(null);
  useEffect(() => () => verification.current?.abort(), []);
  const video = useRef<HTMLVideoElement>(null);
  const scan = useRef(onScan);
  const lastScannedCode = useRef<string | null>(null);
  scan.current = onScan;
  useEffect(() => {
    if (!open || disabled) return;
    let active = true;
    let stream: MediaStream | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = () => {
      active = false;
      if (timer) clearTimeout(timer);
      stream?.getTracks().forEach((track) => track.stop());
      if (video.current) video.current.srcObject = null;
    };
    const hide = () => {
      if (document.hidden) {
        stop();
        setOpen(false);
      }
    };
    document.addEventListener("visibilitychange", hide);
    const start = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia)
          throw new Error(
            "Camera cần kết nối HTTPS và trình duyệt hỗ trợ. Bạn có thể nhập mã thủ công bên dưới.",
          );
        const decoder = await import("jsqr");
        if (!active) return;
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (!active) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        const element = video.current;
        if (!element) {
          stop();
          return;
        }
        element.srcObject = stream;
        await element.play();
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context)
          throw new Error(
            "Không thể đọc hình ảnh camera. Vui lòng nhập mã thủ công.",
          );
        const read = () => {
          if (!active) return;
          if (element.readyState >= 2 && element.videoWidth) {
            const scale = Math.min(1, 640 / element.videoWidth);
            canvas.width = Math.round(element.videoWidth * scale);
            canvas.height = Math.round(element.videoHeight * scale);
            context.drawImage(element, 0, 0, canvas.width, canvas.height);
            const pixels = context.getImageData(
              0,
              0,
              canvas.width,
              canvas.height,
            );
            const code = decoder.default(
              pixels.data,
              canvas.width,
              canvas.height,
              { inversionAttempts: "dontInvert" },
            );
            if (code) {
              const codeData = code.data;
              if (lastScannedCode.current === codeData) {
                timer = setTimeout(read, 200);
                return;
              }
              lastScannedCode.current = codeData;
              stop();
              setOpen(false);
              void submitCode(codeData);
              return;
            }
          }
          timer = setTimeout(read, 200);
        };
        read();
      } catch {
        if (!active) return;
        stop();
        setOpen(false);
      }
    };
    void start();
    return () => {
      stop();
      document.removeEventListener("visibilitychange", hide);
    };
  }, [open, disabled]);
  useEffect(() => {
    if (!open) {
      lastScannedCode.current = null;
    }
  }, [open]);
  const submitCode = async (raw: string) => {
    if (disabled || verification.current) return;
    const controller = new AbortController();
    verification.current = controller;
    setVerifying(true);
    setVerificationError("");
    try {
      await scan.current(raw, controller.signal);
      if (controller.signal.aborted) return;
      setManualCode("");
      setShowManualCode(false);
    } catch (error) {
      if (controller.signal.aborted) return;
      setManualCode(raw);
      setVerificationError(
        error instanceof Error
          ? error.message
          : "Không thể xác minh mã OTP. Vui lòng thử lại.",
      );
      setShowManualCode(true);
    } finally {
      if (!controller.signal.aborted) {
        verification.current = null;
        setVerifying(false);
      }
    }
  };
  const handleManualSubmit = () => {
    const code = manualCode.trim();
    if (!code) return;
    void submitCode(code);
  };
  return (
    <div className="flex h-full min-h-0 w-full max-w-md flex-col overflow-hidden rounded-3xl bg-white px-6 pt-4 pb-4 mb-4 shadow-sm sm:px-10 sm:pt-6">
      <div className="flex min-h-0 flex-1 flex-col justify-center">
        <div className="relative mx-auto shrink-0 aspect-square w-[min(100%,32dvh)] max-w-72">
          {open && (
            <video
              ref={video}
              autoPlay
              playsInline
              muted
              aria-label="Camera quét mã QR phiếu bầu"
              className="absolute inset-0 size-full rounded-xl bg-stone-950 object-cover"
            />
          )}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${open ? "text-white" : "text-black"}`}
          >
            <span className="absolute left-0 top-0 size-10 rounded-tl-xl border-l-4 border-t-4" />
            <span className="absolute right-0 top-0 size-10 rounded-tr-xl border-r-4 border-t-4" />
            <span className="absolute bottom-0 left-0 size-10 rounded-bl-xl border-b-4 border-l-4" />
            <span className="absolute bottom-0 right-0 size-10 rounded-br-xl border-b-4 border-r-4" />
          </div>
          {!open && (
            <button
              type="button"
              disabled={disabled || verifying}
              aria-label="Chạm để mở camera quét mã QR"
              className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-50"
              onClick={() => {
                setOpen(true);
              }}
            />
          )}
        </div>
        {open ? (
          <div className="mt-3 text-center">
            <p role="status" className="text-sm text-stone-600">
              Đưa mã QR phiếu bầu vào giữa khung hình.
            </p>
            <Button
              type="button"
              variant="ghost"
              className="mt-2 gap-2"
              onClick={() => setOpen(false)}
            >
              Tắt camera
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="ghost"
            disabled={disabled || verifying}
            className="mt-3 min-h-16 w-full flex-col gap-2 text-center text-stone-700"
            onClick={() => {
              setOpen(true);
            }}
          >
            <span className="whitespace-normal">
              Chạm để mở camera quét mã QR
            </span>
          </Button>
        )}
      </div>
      <div className="order-last -mx-6 mt-auto shrink-0 text-center sm:-mx-10">
        <Button
          type="button"
          variant="ghost"
          className="min-h-12 w-full rounded-none px-6 text-base font-medium text-stone-900"
          aria-haspopup="dialog"
          onClick={() => {
            setShowManualCode(true);
            setOpen(false);
          }}
        >
          Nhập mã OTP
        </Button>
      </div>
      <Dialog
        open={showManualCode}
        onOpenChange={(value) => {
          if (!verifying) {
            setShowManualCode(value);
            setVerificationError("");
          }
        }}
        title="Nhập mã OTP"
        description="Nhập mã trên phiếu để tiếp tục."
        closeLabel="Đóng"
      >
        <form
          id="scrutineer-manual-code"
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            handleManualSubmit();
          }}
        >
          <Input
            id="scrutineer-ticket-code"
            type="text"
            autoFocus
            inputMode="text"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            maxLength={ELECTION_OTP_LENGTH}
            pattern="[A-Z]{8}"
            autoComplete="one-time-code"
            value={manualCode}
            aria-label="Mã OTP"
            aria-invalid={Boolean(verificationError)}
            aria-describedby={
              verificationError ? "scrutineer-otp-error" : undefined
            }
            onChange={(event) => {
              const code = formatElectionOtpInput(event.target.value);
              setManualCode(code);
              setVerificationError("");
              if (ELECTION_OTP_PATTERN.test(code)) {
                void submitCode(code);
              }
            }}
            placeholder="ABCDEFGH"
            className="h-12 w-full text-base"
            disabled={disabled || verifying}
          />
          {verificationError && (
            <p
              id="scrutineer-otp-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {verificationError}
            </p>
          )}
          <Button
            type="submit"
            className="min-h-12 w-full"
            disabled={disabled || verifying || !manualCode.trim()}
          >
            {verifying ? "Đang xác minh…" : "Xác nhận"}
          </Button>
        </form>
      </Dialog>
    </div>
  );
}
