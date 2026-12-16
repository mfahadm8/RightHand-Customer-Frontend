import { useRef, useState, type PointerEvent } from "react";

/** A bottom sheet's drag handle: the sheet follows the finger, then settles.
 * Up opens it; down folds it, and down on a folded sheet closes it. A short move is a tap. */
export function useSheetDrag(open: boolean, setOpen: (open: boolean) => void, onClose: () => void) {
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const [dy, setDy] = useState(0);
  const end = () => {
    if (start.current === null) return;
    if (dy < -24) setOpen(true);
    else if (dy > 24 && open) setOpen(false);
    else if (dy > 24) onClose();
    start.current = null;
    setDy(0);
  };
  return {
    /** The sheet's offset while dragging: down freely, up only a little (it then opens). */
    offset: Math.max(dy, -24),
    handlers: {
      onPointerDown: (e: PointerEvent<HTMLElement>) => {
        start.current = e.clientY;
        moved.current = false;
        e.currentTarget.setPointerCapture?.(e.pointerId);
      },
      onPointerMove: (e: PointerEvent<HTMLElement>) => {
        if (start.current === null) return;
        const d = e.clientY - start.current;
        if (Math.abs(d) > 6) moved.current = true;
        setDy(d);
      },
      onPointerUp: end,
      onPointerCancel: end,
    },
    /** True when the pointer just dragged, so the click that follows is not a tap. */
    wasDrag: () => moved.current,
    /** Fold or unfold, as a tap on the handle does. */
    set: setOpen,
  };
}
