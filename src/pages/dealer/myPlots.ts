/** A Gold dealer's live plots, `/d/<handle>/stock.json` (backend spec 0048). No plot number, no price. */
import type { PlotSnapshot } from "@/pages/plot/plotData";

export interface MyPlot {
  code: string;
  block: string;
  size: string;
  deal: string;
  features: string[];
  confirmed: string;
  wa: string;
}
export interface MyPlots {
  business: NonNullable<PlotSnapshot["business"]>;
  society: string;
  updated: string;
  plots: MyPlot[];
}

const SAFE = /^[A-Za-z0-9-]{1,60}$/;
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
    .map(({ code, block, size, deal, features, confirmed, wa }) => ({ code, block, size, deal, features: features ?? [], confirmed, wa }));
  return { business: data.business, society: data.society, updated: data.updated, plots };
}
