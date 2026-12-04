import { useEffect, useRef, useState, type MouseEvent } from "react";

export function useLocationOverride(
  onConfirm: (secret: string) => Promise<void>,
) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const taps = useRef<number[]>([]);
  const busy = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const onPageClick = (event: MouseEvent<HTMLElement>) => {
    if (
      open ||
      busy.current ||
      !(event.target instanceof Element) ||
      event.target.closest(
        "button,input,textarea,select,label,a,summary,[contenteditable],[role=button],[role=dialog]",
      )
    )
      return;
    const now = performance.now();
    taps.current = [...taps.current.filter((time) => now - time <= 10000), now];
    if (taps.current.length >= 10) {
      taps.current = [];
      setError("");
      setOpen(true);
    }
  };
  const confirm = async (secret: string) => {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      await onConfirm(secret);
      if (mounted.current) setOpen(false);
    } catch (error) {
      if (mounted.current)
        setError(
          error instanceof Error
            ? error.message
            : "Không thể xác nhận. Vui lòng thử lại.",
        );
    } finally {
      busy.current = false;
      if (mounted.current) setPending(false);
    }
  };
  return {
    open,
    pending,
    error,
    onPageClick,
    confirm,
    onOpenChange: (value: boolean) => {
      if (!busy.current) {
        setOpen(value);
        setError("");
      }
    },
  };
}
