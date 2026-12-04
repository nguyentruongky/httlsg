import { useState, useEffect, useRef } from "react";
import { Button, Input } from "@org/ui";
import { LocationPermissionHelp } from "./location-permission-help";
import {
  ELECTION_OTP_LENGTH,
  ELECTION_OTP_PATTERN,
  formatElectionOtpInput,
  type PublicElectionJoin,
} from "@org/core";
export function PublicJoinCard({
  busy,
  onJoin,
  silent = false,
  initialPin = "",
  error = "",
  locationDenied = false,
  locationEligible = false,
  locationChecking = false,
  locationMessage = "Đang kiểm tra khu vực kết nối…",
  onRetryLocation,
  deviceLocked = false,
  lockExpiresAt = null,
}: {
  busy: boolean;
  onJoin: (credential: PublicElectionJoin) => Promise<boolean>;
  silent?: boolean;
  initialPin?: string;
  error?: string;
  locationDenied?: boolean;
  locationEligible?: boolean;
  locationChecking?: boolean;
  locationMessage?: string;
  onRetryLocation?: () => void;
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
      ELECTION_OTP_PATTERN.test(initialPin) &&
      !busy &&
      locationEligible &&
      !locationChecking &&
      !localDeviceLocked &&
      !joinAttemptedRef.current
    ) {
      joinAttemptedRef.current = true;
      void onJoin({ pin: initialPin });
    }
  }, [
    initialPin,
    busy,
    onJoin,
    localDeviceLocked,
    locationEligible,
    locationChecking,
  ]);
  const changePin = (value: string) => {
    if (busy || localDeviceLocked || !locationEligible || locationChecking)
      return;
    const code = formatElectionOtpInput(value);
    setPin(code);
    if (ELECTION_OTP_PATTERN.test(code)) {
      joinAttemptedRef.current = true;
      void onJoin({ pin: code });
    }
  };
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };
  return (
    <section
      aria-busy={busy || locationChecking}
      className="mx-auto w-full max-w-md space-y-6 rounded-2xl border border-[#e6e4dd] bg-white pt-5 sm:pt-7 px-5 sm:px-7 pb-3 sm:pb-4"
    >
      <div>
        <h1 className="text-2xl font-bold">Tham gia bầu cử</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#777368]">
          Nhập mã OTP gồm 8 chữ cái in hoa (A–Z) do Ban kiểm phiếu cung cấp.
        </p>
      </div>
      <div className="space-y-2 rounded-xl bg-muted p-3 text-sm text-muted-foreground">
        <p id="public-entry-location" role="status">
          {locationChecking
            ? "Đang kiểm tra khu vực kết nối…"
            : locationMessage}
        </p>
        {!locationEligible && !locationChecking && onRetryLocation && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            disabled={busy}
            onClick={onRetryLocation}
          >
            Kiểm tra lại khu vực
          </Button>
        )}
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
        <span className="text-sm font-medium">Mã OTP 8 chữ cái</span>
        <Input
          value={pin}
          onChange={(event) => changePin(event.target.value)}
          onFocus={() => {
            if (error && pin && !locationDenied) setPin("");
          }}
          disabled={
            busy || localDeviceLocked || !locationEligible || locationChecking
          }
          inputMode="text"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          autoComplete="one-time-code"
          pattern="[A-Z]{8}"
          maxLength={ELECTION_OTP_LENGTH}
          aria-label="Mã OTP 8 chữ cái"
          aria-describedby="public-pin-help public-entry-location"
          placeholder="ABCDEFGH"
          className="h-16 rounded-xl border-[#d7dfd4] bg-[#f8f7f3] text-center font-mono text-2xl tracking-[.12em] shadow-none mt-2 sm:text-3xl"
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
      {locationDenied && !localDeviceLocked && (
        <LocationPermissionHelp
          disabled={busy || !ELECTION_OTP_PATTERN.test(pin)}
          onRetry={() => void onJoin({ pin })}
        />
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
