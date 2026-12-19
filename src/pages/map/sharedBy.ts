/** Backend spec 0067: a Gold dealer's shared plot link opens the map at `/<society>?plot=<code>&by=<handle>`.
 * The dealer comes from that link's own snapshot (`/p/<code>/<handle>/plot.json`, spec 0021), read with the
 * plot page's checks; its code loads only when the address has `by`. */
import { useEffect, useState } from "react";
import type { PlotSnapshot } from "@/pages/plot/plotData";

export interface SharedBy {
  business: NonNullable<PlotSnapshot["business"]>;
  /** Where the WhatsApp button goes: the link's `wa/` page (taps counted), else the dealer's wa.me link. */
  tap: string;
}

/** The link's plot and dealer handle, or null when the address has no `by`. */
export function sharedFrom(search: string): { code: string; by: string } | null {
  const q = new URLSearchParams(search);
  const code = q.get("plot"), by = q.get("by");
  return code && by ? { code, by } : null;
}

/** `undefined` while the snapshot loads; `null` with no `by`, a link with no dealer (Free or paused) or any
 * failure. `off`: a dealer's own map or an office page, which show their own dealer. */
export function useSharedBy(search: string, off: boolean): SharedBy | null | undefined {
  const [from] = useState(() => (off ? null : sharedFrom(search))); // the address the buyer arrived on
  const [got, setGot] = useState<SharedBy | null | undefined>(from ? undefined : null);
  useEffect(() => {
    if (!from) return;
    const ctrl = new AbortController(), live = () => !ctrl.signal.aborted;
    import("@/pages/plot/plotData")
      .then((m) => m.fetchPlot(from.code, from.by, ctrl.signal))
      .then((plot) => live() && setGot(plot.business ? { business: plot.business, tap: plot.tap_href ?? plot.business.whatsapp_url } : null))
      .catch(() => live() && setGot(null));
    return () => ctrl.abort();
  }, [from]);
  return got;
}
