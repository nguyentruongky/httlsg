import { useState, useEffect, useRef } from "react";
import { Input } from "@org/ui";
import type { PublicElectionJoin } from "@org/core";
export function PublicJoinCard({
  busy,
  onJoin,
  silent = false,
  initialPin = "",
  error = "",
  deviceLocked = false,
  lockExpiresAt = null,
}: {
  busy: boolean;
  onJoin: (credential: PublicElectionJoin) => Promise<boolean>;
  silent?: boolean;
  initialPin?: string;
  error?: string;
  deviceLocked?: boolean;
  lockExpiresAt?: number | null;
}) {
  const [pin, setPin] = useState(initialPin || "");
  const [, setNow] = useState(Date.now);
  const now = Date.now();
  const joinAttemptedRef = useRef(false);
  const localDeviceLocked =
    deviceLocked && (lockExpiresAt === null || lockExpiresAt > now);
  const lockTimeRemaining = Math.max(
    0,
    Math.ceil(((lockExpiresAt ?? now) - now) / 1000),
  );
  useEffect(() => {
    setNow(Date.now());
    if (!deviceLocked || !lockExpiresAt) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [deviceLocked, lockExpiresAt]);
  useEffect(() => {
    if (
      initialPin &&
      initialPin.length === 6 &&
      !busy &&
      !localDeviceLocked &&
      !joinAttemptedRef.current
    ) {
      joinAttemptedRef.current = true;
      void onJoin({ pin: initialPin });
    }
  }, [initialPin, busy, onJoin, localDeviceLocked]);
  const changePin = (value: string) => {
    if (busy || localDeviceLocked) return;
    const digits = value.replace(/\D/g, "").slice(0, 6);
    setPin(digits);
    if (digits.length === 6) {
      joinAttemptedRef.current = true;
      void onJoin({ pin: digits });
    }
  };
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };
  return (
    <section
      aria-busy={busy}
      className="mx-auto w-full max-w-md space-y-6 rounded-2xl border border-[#e6e4dd] bg-white pt-5 sm:pt-7 px-5 sm:px-7 pb-3 sm:pb-4"
    >
      <div>
        <h1 className="text-2xl font-bold">Tham gia bầu cử</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#777368]">
          Nhập mã OTP gồm 6 chữ số do Ban kiểm phiếu cung cấp.
        </p>
      </div>
      {localDeviceLocked && (
        <div
          role="alert"
          className="text-center text-sm text-red-700 bg-red-50 rounded-xl p-4"
        >
          <p className="font-semibold">Thiết bị bị khóa tạm thời</p>
          <p className="mt-1">
            Vui lòng đợi{" "}
            <span className="font-mono">{formatTime(lockTimeRemaining)}</span>{" "}
            trước khi thử lại.
          </p>
        </div>
      )}
      <label className="block space-y-2">
        <span className="text-sm font-medium">Mã OTP 6 chữ số</span>
        <Input
          value={pin}
          onChange={(event) => changePin(event.target.value)}
          onFocus={() => {
            if (error && pin) setPin("");
          }}
          disabled={busy || localDeviceLocked}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          aria-label="Mã OTP 6 chữ số"
          aria-describedby="public-pin-help"
          placeholder="000000"
          className="h-16 rounded-xl border-[#d7dfd4] bg-[#f8f7f3] text-center font-mono text-3xl tracking-[.35em] shadow-none mt-2"
        />
      </label>
      {error && !localDeviceLocked && (
        <p
          id="public-pin-help"
          role="alert"
          className="text-center text-sm text-red-700 bg-red-50 rounded-xl p-3"
        >
          {error}
        </p>
      )}
      {!error && !localDeviceLocked && (
        <p
          id="public-pin-help"
          role={busy ? "status" : undefined}
          className={silent ? "sr-only" : "text-center text-sm text-[#777368]"}
        >
          {busy ? "Đang kiểm tra phiên bầu cử…" : ""}
        </p>
      )}
    </section>
  );
}
