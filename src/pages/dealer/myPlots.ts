/** A Gold dealer's live plots, `/d/<handle>/stock.json` (backend spec 0049). No plot number, no price. */
import type { PlotSnapshot } from "@/pages/plot/plotData";

export interface MyPlot {
  code: string;
  block: string;
  size: string;
  deal: string;
  features: string[];
  confirmed: string;
  wa: string;
  /** Spec 0053 (Gold `my_plots.map` on): the plan plot code, the society id, the demand in PKR
   * (only while the price is inside its window) and when that window ends (ISO UTC; absent when
   * it is open-ended). Each is absent otherwise. */
  plot?: string;
  society?: string;
  demand?: number;
  demand_until?: string;
  /** Spec 0057 office page: the card's dealer handle and name. */
  d?: string;
  by?: string;
}
export interface MyPlots {
  business: NonNullable<PlotSnapshot["business"]>;
  society: string;
  updated: string;
  plots: MyPlot[];
  /** Spec 0053: the dealer's society map is on (`/<society>/<handle>`). */
  map?: boolean;
  /** Spec 0057 office page: the office title and its dealers' handles. */
  title?: string;
  handles?: string[];
}

const SAFE = /^[A-Za-z0-9-]{1,60}$/;
const SOCIETY = /^[a-z0-9-]{1,60}$/;
const STALE_DAYS = 30;

/** Worked out on the phone, so an old page still greys what went stale since. */
export const isStale = (confirmed: string, now = Date.now()) =>
  now - new Date(`${confirmed}T00:00:00`).getTime() > STALE_DAYS * 86_400_000;

/** Only the known fields go to the screen; a card whose link is not wa.me with its code is dropped. */
export async function fetchMyPlots(handle: string, signal: AbortSignal): Promise<MyPlots> {
  if (!SAFE.test(handle)) throw new Error("not_found");
  const res = await fetch(`/d/${handle}/stock.json`, { signal, cache: "no-cache" });
  if (res.status === 403 || res.status === 404) throw new Error("not_found");
  if (!res.ok) throw new Error("error");
  const data = (await res.json().catch(() => {
    throw new Error("not_found");
  })) as MyPlots;
  if (!data.business || !Array.isArray(data.plots)) throw new Error("not_found");
  const plots = data.plots
    .filter((p) => typeof p.wa === "string" && p.wa.startsWith("https://wa.me/") && decodeURIComponent(p.wa).includes(p.code))
    .map(({ code, block, size, deal, features, confirmed, wa, plot, society, demand, demand_until: until }) => ({
      code, block, size, deal, features: features ?? [], confirmed, wa,
      // Spec 0053: kept only when well formed, so a bad value never reaches the map or a picture.
      ...(typeof plot === "string" && SAFE.test(plot) ? { plot } : {}),
      ...(typeof society === "string" && SOCIETY.test(society) ? { society } : {}),
      ...(typeof demand === "number" && Number.isFinite(demand) && demand > 0 ? { demand } : {}),
      ...(typeof until === "string" && !Number.isNaN(Date.parse(until)) ? { demand_until: until } : {}),
    }));
  return { business: data.business, society: data.society, updated: data.updated, plots, ...(data.map === true ? { map: true } : {}) };
}
