import { useCallback, useEffect, useRef, useState } from "react";
import type { HTMLAttributes } from "react";
import {
  candidateInsertionIndex,
  type CandidateDropPosition,
} from "./candidate-order";

type Drop = { key: string; position: CandidateDropPosition };
type Drag = {
  source: string;
  pointerId: number;
  row: HTMLTableRowElement;
  startX: number;
  startY: number;
  x: number;
  y: number;
  touch: boolean;
  active: boolean;
};

const controls = "button,a,select,textarea,[contenteditable=true]";

function dropAt(current: Drag, keys: string[]): Drop | null {
  const row = document
    .elementFromPoint(current.x, current.y)
    ?.closest<HTMLTableRowElement>("[data-candidate-key]");
  const key = row?.dataset.candidateKey;
  if (
    !row ||
    !key ||
    key === current.source ||
    row.closest("tbody") !== current.row.closest("tbody")
  )
    return null;
  const bounds = row.getBoundingClientRect();
  const drop: Drop = {
    key,
    position: current.y < bounds.top + bounds.height / 2 ? "before" : "after",
  };
  const insertion = candidateInsertionIndex(
    keys,
    current.source,
    key,
    drop.position,
  );
  return insertion < 0 || insertion === keys.indexOf(current.source)
    ? null
    : drop;
}

export function useCandidateReordering({
  keys,
  disabled,
  onReorder,
  onReorderingChange,
}: {
  keys: string[];
  disabled: boolean;
  onReorderingChange: (moving: boolean) => void;
  onReorder: (
    source: string,
    target: string,
    position: CandidateDropPosition,
  ) => void;
}) {
  const drag = useRef<Drag | null>(null);
  const notifyReordering = useRef(onReorderingChange);
  notifyReordering.current = onReorderingChange;
  const currentKeys = useRef(keys);
  currentKeys.current = keys;
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressClick = useRef(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [drop, setDrop] = useState<Drop | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const cancel = useCallback(() => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
    const current = drag.current;
    drag.current = null;
    if (current) notifyReordering.current(false);
    if (current?.row.hasPointerCapture(current.pointerId))
      current.row.releasePointerCapture(current.pointerId);
    setActiveKey(null);
    setDrop(null);
  }, []);

  const activate = () => {
    const current = drag.current;
    if (!current) return;
    current.active = true;
    current.row.setPointerCapture(current.pointerId);
    current.row.focus({ preventScroll: true });
    window.getSelection()?.removeAllRanges();
    setActiveKey(current.source);
    setAnnouncement("Kéo đến đường chèn rồi thả để sắp xếp.");
  };

  useEffect(() => {
    if (disabled) cancel();
  }, [disabled, cancel]);
  useEffect(() => {
    // A short hold starts touch dragging; ordinary swipes still scroll the list.
    const preventScroll = (event: TouchEvent) => {
      if (drag.current?.active && event.cancelable) event.preventDefault();
    };
    document.addEventListener("touchmove", preventScroll, { passive: false });
    return () => {
      document.removeEventListener("touchmove", preventScroll);
      if (holdTimer.current) clearTimeout(holdTimer.current);
      if (clickTimer.current) clearTimeout(clickTimer.current);
      const current = drag.current;
      drag.current = null;
      if (current) notifyReordering.current(false);
      if (current?.row.hasPointerCapture(current.pointerId))
        current.row.releasePointerCapture(current.pointerId);
    };
  }, []);

  useEffect(() => {
    if (!activeKey) return;
    let frame: number;
    const tick = () => {
      const current = drag.current;
      if (!current?.active) return;
      let scroller: HTMLElement | null = current.row.parentElement;
      while (
        scroller &&
        !(
          scroller.scrollHeight > scroller.clientHeight &&
          /auto|scroll/.test(getComputedStyle(scroller).overflowY)
        )
      )
        scroller = scroller.parentElement;
      const bounds = scroller?.getBoundingClientRect();
      const top = Math.max(0, bounds?.top ?? 0);
      const bottom = Math.min(
        window.innerHeight,
        bounds?.bottom ?? window.innerHeight,
      );
      const speed =
        current.y < top + 48 ? -10 : current.y > bottom - 48 ? 10 : 0;
      if (speed) {
        if (scroller) scroller.scrollBy(0, speed);
        else window.scrollBy(0, speed);
      }
      const next = dropAt(current, currentKeys.current);
      setDrop((previous) =>
        previous?.key === next?.key && previous?.position === next?.position
          ? previous
          : next,
      );
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [activeKey]);

  const move = (
    source: string,
    target: string,
    position: CandidateDropPosition,
  ) => {
    if (disabled || source === target) return;
    const sourceIndex = keys.indexOf(source);
    const insertion = candidateInsertionIndex(keys, source, target, position);
    if (insertion < 0 || insertion === sourceIndex) return;
    onReorder(source, target, position);
    setAnnouncement(`Đã chuyển ứng viên đến vị trí ${insertion + 1}.`);
  };

  const rowProps = (key: string): HTMLAttributes<HTMLTableRowElement> => ({
    tabIndex: disabled ? undefined : 0,
    "aria-disabled": disabled,
    onPointerDownCapture: (event) => {
      if (
        disabled ||
        event.button !== 0 ||
        !event.isPrimary ||
        (event.target instanceof Element && event.target.closest(controls))
      )
        return;
      cancel();
      const touch = event.pointerType === "touch";
      drag.current = {
        source: key,
        pointerId: event.pointerId,
        row: event.currentTarget,
        startX: event.clientX,
        startY: event.clientY,
        x: event.clientX,
        y: event.clientY,
        touch,
        active: false,
      };
      notifyReordering.current(true);
      if (touch) holdTimer.current = setTimeout(activate, 300);
    },
    onPointerMoveCapture: (event) => {
      const current = drag.current;
      if (!current || current.pointerId !== event.pointerId) return;
      current.x = event.clientX;
      current.y = event.clientY;
      if (
        !current.active &&
        Math.hypot(current.x - current.startX, current.y - current.startY) >= 6
      ) {
        if (current.touch) {
          cancel();
          return;
        }
        activate();
      }
      if (current.active) {
        event.preventDefault();
        setDrop(dropAt(current, keys));
      }
    },
    onPointerUpCapture: (event) => {
      const current = drag.current;
      if (!current || current.pointerId !== event.pointerId) return;
      current.x = event.clientX;
      current.y = event.clientY;
      const next = current.active ? dropAt(current, keys) : null;
      if (current.active) {
        event.preventDefault();
        suppressClick.current = true;
        if (clickTimer.current) clearTimeout(clickTimer.current);
        clickTimer.current = setTimeout(() => {
          suppressClick.current = false;
        }, 0);
      }
      cancel();
      if (next) move(current.source, next.key, next.position);
    },
    onClickCapture: (event) => {
      if (!suppressClick.current) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick.current = false;
    },
    onPointerCancel: cancel,
    onLostPointerCapture: (event) => {
      if (event.target === event.currentTarget && drag.current?.active)
        cancel();
    },
    onPointerLeave: () => {
      if (drag.current && !drag.current.active) cancel();
    },
    onDragStart: (event) => event.preventDefault(),
    onContextMenu: (event) => {
      if (drag.current?.active) event.preventDefault();
    },
    onKeyDown: (event) => {
      if (event.key === "Escape") {
        cancel();
        return;
      }
      if (
        event.target !== event.currentTarget ||
        disabled ||
        !["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)
      )
        return;
      event.preventDefault();
      cancel();
      const index = keys.indexOf(key);
      const target =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? keys.length - 1
            : index + (event.key === "ArrowUp" ? -1 : 1);
      if (target >= 0 && target < keys.length)
        move(key, keys[target], target < index ? "before" : "after");
    },
  });

  return { activeKey, drop, announcement, rowProps };
}
