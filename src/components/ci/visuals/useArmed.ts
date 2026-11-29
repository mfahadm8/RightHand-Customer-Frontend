import { useEffect, useState } from "react";

/**
 * useArmed: true only after the visual has mounted in a browser that allows motion.
 *
 * Every visual in this folder hides its "from" states (opacity 0, translated) only under the `.rh-armed` root
 * class this hook drives. The server render, no-JS visitors, crawlers, link previews and reduced-motion users
 * therefore always get the final, readable frame; JS arms the visual on mount and the scroll reveal replays it.
 */
export function useArmed(): boolean {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);
  }, []);

  return armed;
}

/** Root class for an armed visual (empty string when not armed). */
export const armedClass = (armed: boolean) => (armed ? " rh-armed" : "");
