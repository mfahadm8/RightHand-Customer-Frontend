/** Spec 0054: Gold dealers' public listings on `/map/<society>`, from `m/<society>/listings.json`.
 * Pure functions: the 0053 card rules (30-day hiding, `demand_until`) decide what a buyer sees. */
import { isStale, type MyPlot } from "@/pages/dealer/myPlots";

/** One dealer's card on a plot; `card` keeps the 0053 shape so `priceText` labels it the same way. */
export interface Offer { handle: string; name: string; wa: string; card: MyPlot }
interface FileCard { code?: unknown; plot?: unknown; block?: unknown; size?: unknown; deal?: unknown; demand?: unknown; demand_until?: unknown; confirmed?: unknown }
interface FileDealer { handle?: unknown; name?: unknown; wa?: unknown; cards?: unknown }

const SAFE = /^[A-Za-z0-9-]{1,60}$/, DAY = /^\d{4}-\d{2}-\d{2}$/, WA = /^https:\/\/wa\.me\/\d+$/;
const str = (v: unknown) => (typeof v === "string" ? v : "");

/** The file's live cards grouped by plan plot code; a malformed dealer or card is dropped,
 * a stale card (30 days) is hidden; `priceText` hides a demand past `demand_until`. */
export function offersByPlot(file: unknown, now = Date.now()): Map<string, Offer[]> {
  const out = new Map<string, Offer[]>();
  const dealers = (file as { dealers?: unknown } | null)?.dealers;
  for (const d of Array.isArray(dealers) ? (dealers as FileDealer[]) : []) {
    const handle = str(d.handle), name = str(d.name), wa = str(d.wa);
    if (!SAFE.test(handle) || !name || !WA.test(wa) || !Array.isArray(d.cards)) continue;
    for (const c of d.cards as FileCard[]) {
      const plot = str(c.plot), confirmed = str(c.confirmed), code = str(c.code);
      if (!SAFE.test(plot) || !DAY.test(confirmed) || isStale(confirmed, now)) continue;
      const until = str(c.demand_until);
      const card: MyPlot = {
        code: SAFE.test(code) ? code : plot, plot, block: str(c.block), size: str(c.size), deal: str(c.deal), features: [], confirmed, wa: "",
        ...(typeof c.demand === "number" && c.demand > 0 ? { demand: c.demand } : {}),
        ...(until && !Number.isNaN(Date.parse(until)) ? { demand_until: until } : {}),
      };
      out.set(plot, [...(out.get(plot) ?? []), { handle, name, wa, card }]);
    }
  }
  return out;
}

/** The dealer's number with "Hi, I'm interested in plot <plot>". */
export const askLink = (wa: string, text: string) => `${wa}?text=${encodeURIComponent(text)}`;
