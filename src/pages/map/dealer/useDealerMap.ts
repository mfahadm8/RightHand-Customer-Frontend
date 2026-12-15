/** Spec 0053: the dealer's stock for `/<society>/<handle>`. No stock file, one without
 * `map: true`, or one with no listing in this society leaves the plain public map (no dealer
 * layer and no events, as spec 0051 says for `/<society>`).
 * Spec 0057: on an office host, `/<society>` merges the office's dealers (`s/<name>/site.json`),
 * one layer per dealer, each with its own number; a missing site file is "off" (not active).
 * The dealer's components (`kit.ts`) load only after a stock file says `map: true`. */
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { fetchMyPlots, type MyPlots } from "@/pages/dealer/myPlots";
import { OFFICE } from "@/pages/office/host";
import type { MapIndex } from "@/pages/plot/societyMap";
import { findPlot, type Hit } from "../societyIndex";
import type { Layer } from "./dealerMap";
import type * as KitModule from "./kit";
import type * as DealerBarModule from "@/pages/plot/DealerBar";

export type Kit = typeof KitModule & { DealerBar: (p: Parameters<typeof DealerBarModule.default>[0]) => ReactNode };
export interface Dealer { handle: string; stock: MyPlots; layer: Layer; kit: Kit }
type Stock = { handle: string; stock: MyPlots };

/** `undefined` while a dealer link's stock file is still being checked, so the page can hold the
 * public header back (it is not loaded at all on a dealer's map); `null` for the plain map. */
export function useDealerMap(handle: string, society: string, index: MapIndex | null, office = OFFICE): Dealer[] | null | undefined | "off" {
  const [got, setGot] = useState<{ stocks: Stock[]; kit: Kit } | null>(null);
  const [plain, setPlain] = useState<null | undefined | "off">(handle || office ? undefined : null);
  const [hits, setHits] = useState<ReadonlyMap<string, Hit>>(new Map());
  useEffect(() => {
    if (!handle && !office) return;
    const ctrl = new AbortController(), live = () => !ctrl.signal.aborted;
    const handles = handle ? Promise.resolve([handle]) : import("@/pages/office/office").then((o) => o.fetchSite(office, ctrl.signal)).then((s) => s.dealers);
    handles.then((hs) => Promise.all(hs.map((h) => fetchMyPlots(h, ctrl.signal).then((stock) => ({ handle: h, stock }), () => null))).then((all) => {
      const stocks = all.filter((x): x is Stock => !!x?.stock.map && x.stock.plots.some((c) => c.society === society));
      // An office map has the plain header, so only a dealer link loads the dealer bar.
      return stocks.length ? Promise.all([import("./kit"), handle ? import("@/pages/plot/DealerBar") : null])
        .then(([kit, bar]) => live() && setGot({ stocks, kit: { ...kit, DealerBar: bar ? bar.default : () => null } })) : setPlain(null);
    }), () => live() && setPlain("off")).catch(() => live() && setPlain(null));
    return () => ctrl.abort();
  }, [handle, society, office]);
  useEffect(() => void (got && got.kit.sendDealerOpen(got.stocks.map((s) => s.handle))), [got]);
  // Each plotted card is found through the same search files as `?plot=`; a miss counts on its block's stamp.
  useEffect(() => {
    if (!got || !index) return;
    let live = true;
    const codes = [...new Set(got.stocks.flatMap((s) => s.stock.plots.filter((c) => c.plot && c.society === society).map((c) => c.plot!)))];
    Promise.all(codes.map((code) => findPlot(index, code).catch(() => null))).then((found) => {
      if (live) setHits(new Map(found.flatMap((h, i) => (h ? [[codes[i], h] as const] : []))));
    });
    return () => { live = false; };
  }, [got, index, society]);
  const dealers = useMemo(() => (got && index ? got.stocks.map((s) => ({ ...s, kit: got.kit, layer: got.kit.layout(index.outlines, s.stock.plots, hits, society) })) : null), [got, index, hits, society]);
  return dealers ?? plain;
}
