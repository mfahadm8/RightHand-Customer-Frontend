/** The static plot link snapshot, `/p/<code>/<handle>/plot.json` (backend spec 0021). */
export interface PlotSnapshot {
  code: string;
  society: string;
  block: string;
  street: string | null;
  plot_no: string;
  /** True when the number was worked out from neighbouring plots, not read off the society plan. */
  number_inferred?: boolean;
  size: string | null;
  dim: string | null;
  features: string[];
  distances_m: Partial<Record<"gate" | "park" | "mosque", number>>;
  /** Spec 0051: the plot's block anchors, then the society's, nearest first; missing on links written before it. */
  anchors?: { name: string; m: number }[];
  centroid: [number, number];
  outline: number[][];
  imagery: { tile_url: string; attribution: string; versions: { release: number; date: string }[] };
  /** null while paused (spec 0022): the dealer hasn't paid or can't share; the plot stays. */
  business: { name: string; phone: string; phone_display: string; logo_url: string | null; whatsapp_url: string } | null;
  /** True: paused (spec 0022). False with no business: a new dealer not approved yet (spec 0047). */
  paused?: boolean;
  /** Spec 0049: the dealer has a My plots page at `/d/<handle>/` (Gold). */
  my_plots?: boolean;
  /** Spec 0036: the share pictures' RightHand line. `paid`: none; `founding`: "Founding dealer on
   * righthand.pk"; `free`: no dealer, "Map by RightHand". Missing on links shared before it. */
  mark?: "paid" | "founding" | "free";
  /** Spec 0055: a Free dealer, approved, on the share pictures only (never on this page). */
  picture?: { name: string; phone_display: string } | null;
  /** Spec 0025: valley or filled, from the 2000 ground level and its change to about 2013. */
  terrain?: { note: string; rel_2000_m: number | null; change_m: number | null } | null;
  /** "wa/" (spec 0023): a redirect page next to this one, so WhatsApp taps show in the access logs. */
  tap_url?: string | null;
  /** Spec 0025: the society's map index (`/m/<society>/<hash>.json`); null while paused. */
  map_url?: string | null;
  /** Set by fetchPlot: where the WhatsApp button goes. */
  tap_href?: string;
  disclaimer: string;
  possession: { status: "yes" | "no" | "partial" | "unknown"; as_of: string; source: string; stale: boolean } | null;
  /** null while paused (spec 0022): no way to the plot either. */
  directions: { exact: boolean; url: string } | null;
}

export type PlotState = { kind: "loading" } | { kind: "ready"; plot: PlotSnapshot } | { kind: "not_found" | "error" };

const SAFE = /^[A-Za-z0-9-]{1,60}$/;

/** Loads the snapshot next to the page. A malformed path never reaches the network. */
export async function fetchPlot(code: string, handle: string, signal: AbortSignal): Promise<PlotSnapshot> {
  if (!SAFE.test(code) || !SAFE.test(handle)) throw new Error("not_found");
  const res = await fetch(`/p/${code}/${handle}/plot.json`, { signal, cache: "no-cache" });
  if (res.status === 403 || res.status === 404) throw new Error("not_found");
  if (!res.ok) throw new Error("error");
  // A SPA fallback answers a missing file with HTML: that is "not found" too.
  const plot = (await res.json().catch(() => {
    throw new Error("not_found");
  })) as PlotSnapshot;
  // The WhatsApp message must carry the plot code, so the agent knows which plot the buyer means.
  if (plot.code !== code) throw new Error("error");
  // Spec 0047: a new dealer not approved yet shares the full page without a dealer (paused: false).
  if (!plot.business) return { ...plot, paused: plot.paused !== false };
  const wa = plot.business.whatsapp_url;
  if (!wa.startsWith("https://wa.me/") || !decodeURIComponent(wa).includes(code)) throw new Error("error");
  // Only the known relative page is trusted; anything else goes straight to wa.me.
  return { ...plot, tap_href: plot.tap_url === "wa/" ? `/p/${code}/${handle}/wa/` : wa };
}
