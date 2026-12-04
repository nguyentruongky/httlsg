import {
  PUBLIC_OTP_CARD_HEADER,
  PUBLIC_OTP_CARD_INSTRUCTIONS,
} from "@org/core";
import { Badge, cn } from "@org/ui";
import QRCode from "qrcode";
import { useEffect, useRef, useState } from "react";
export type ElectionOtp = {
  id: string;
  order: number;
  pin: string;
  batchId: string;
  usedAt: string | null;
};
export function OtpCard({
  item,
  electionName,
  baseUrl,
}: {
  item: ElectionOtp;
  electionName: string;
  baseUrl?: string;
}) {
  const used = Boolean(item.usedAt);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);
  const qrGenerated = useRef(false);
  const qrUrl = `${baseUrl ?? window.location.origin}/bau-cu?code=${item.pin}`;
  useEffect(() => {
    if (qrGenerated.current || !qrCanvasRef.current) return;
    QRCode.toCanvas(qrCanvasRef.current, qrUrl, {
      width: 128,
      margin: 1,
      errorCorrectionLevel: "M",
    })
      .then(() => {
        const canvas = qrCanvasRef.current;
        if (canvas) {
          setQrDataUrl(canvas.toDataURL("image/png"));
          qrGenerated.current = true;
        }
      })
      .catch(() => {
        // Silently fail, QR code is optional
      });
  }, [qrUrl]);
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border p-5 text-center shadow-none",
        used ? "border-[#d2d3d0] bg-[#f1f1ef]" : "border-[#d5e3da] bg-white",
      )}
      aria-label={`Mã tham gia số ${item.order}`}
    >
      <p
        className={cn(
          "mb-2 text-xs font-medium leading-relaxed",
          used ? "text-[#686a65]" : "text-[#5e5c55]",
        )}
      >
        {PUBLIC_OTP_CARD_HEADER}
      </p>
      <h4
        className={cn(
          "border-b pb-4 text-base font-semibold leading-relaxed",
          used
            ? "border-[#d2d3d0] text-[#686a65]"
            : "border-[#e6e4dd] text-[#215e3d]",
        )}
      >
        {electionName}
      </h4>
      {qrDataUrl && (
        <div className="my-4 flex justify-center">
          <img
            src={qrDataUrl}
            alt={`QR code for ${item.pin}`}
            className="w-28 h-28 sm:w-32 sm:h-32"
          />
        </div>
      )}
      {!qrDataUrl && (
        <div className="my-4 flex justify-center">
          <canvas
            ref={qrCanvasRef}
            className="w-28 h-28 sm:w-32 sm:h-32"
            aria-hidden="true"
          />
        </div>
      )}
      <p
        className={cn(
          "my-2 whitespace-nowrap font-mono text-2xl font-bold tracking-[.12em]",
          used ? "text-[#686a65]" : "text-[#1a1a17]",
        )}
      >
        {item.pin}
      </p>
      <p
        className={cn(
          "flex-1 text-sm leading-relaxed",
          used ? "text-[#686a65]" : "text-[#5e5c55]",
        )}
      >
        {PUBLIC_OTP_CARD_INSTRUCTIONS}
      </p>
      <div
        className={cn(
          "mt-5 flex items-center justify-between gap-2 text-xs",
          used ? "text-[#686a65]" : "text-[#777368]",
        )}
      >
        <span>#{item.order}</span>
        <Badge
          className={
            item.usedAt
              ? "border-stone-200 bg-stone-100 text-stone-600"
              : "border-[#d5e3da] bg-[#f1f6ef] text-[#215e3d]"
          }
        >
          {item.usedAt ? "Đã sử dụng" : "Chưa sử dụng"}
        </Badge>
      </div>
    </article>
  );
}
