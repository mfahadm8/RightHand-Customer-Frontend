import type { ReactNode } from "react";

/** Wraps a RightHand logo with a small tilted "Beta" chip above its right end, while RightHand is in beta (decision 2026-12-15).
 * It sits above the logo, not beside it, so it takes no width in tight headers. */
export const BetaChip = ({ children }: { children: ReactNode }) => (
  <span className="relative inline-flex">
    {children}
    <span className="pointer-events-none absolute -right-2 -top-3 -rotate-6 rounded-sm bg-primary-600 px-1 py-0.5 text-[9px] font-bold uppercase leading-none tracking-wider text-white">
      Beta
    </span>
  </span>
);
