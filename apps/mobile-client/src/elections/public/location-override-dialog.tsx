import { useEffect, useState } from "react";
import { Button, Dialog, Input } from "@org/ui";

export function LocationOverrideDialog({
  open,
  onOpenChange,
  pending,
  error,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  pending: boolean;
  error: string;
  onConfirm: (secret: string) => Promise<void>;
}) {
  const [secret, setSecret] = useState("");
  useEffect(() => {
    if (!open) setSecret("");
  }, [open]);
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Xác nhận truy cập bầu cử"
      description="Nhập mã xác nhận để tiếp tục khi khu vực kết nối chưa phù hợp."
    >
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (/^\d{8}$/.test(secret)) void onConfirm(secret);
        }}
      >
        <label className="block space-y-2">
          <span className="text-sm font-medium">Mã xác nhận</span>
          <Input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={8}
            autoFocus
            value={secret}
            disabled={pending}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "location-override-error" : undefined}
            className="min-h-12 text-base"
            onChange={(event) =>
              setSecret(event.target.value.replace(/\D/g, "").slice(0, 8))
            }
          />
        </label>
        {error && (
          <p
            id="location-override-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <Button
          type="submit"
          disabled={pending || !/^\d{8}$/.test(secret)}
          className="min-h-12 w-full"
        >
          {pending ? "Đang xác nhận…" : "Xác nhận và tiếp tục"}
        </Button>
      </form>
    </Dialog>
  );
}
