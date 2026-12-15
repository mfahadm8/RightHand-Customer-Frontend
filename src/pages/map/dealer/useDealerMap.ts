/** Spec 0053: the dealer's stock for `/<society>/<handle>`. No stock file, one without
 * `map: true`, or one with no listing in this society leaves the plain public map (no dealer
 * layer and no events, as spec 0051 says for `/<society>`).
 * The dealer's components (`kit.ts`) load only after the stock file says `map: true`. */
import { useEffect, useMemo, useState } from "react";
import { fetchMyPlots, type MyPlots } from "@/pages/dealer/myPlots";
import type { MapIndex } from "@/pages/plot/societyMap";
import { findPlot, type Hit } from "../societyIndex";
import type { Layer } from "./dealerMap";
import type * as KitModule from "./kit";
import type * as DealerBarModule from "@/pages/plot/DealerBar";

export type Kit = typeof KitModule & { DealerBar: typeof DealerBarModule.default };
export interface Dealer { stock: MyPlots; layer: Layer; kit: Kit }

/** `undefined` while a dealer link's stock file is still being checked, so the page can hold the
 * public header back (it is not loaded at all on a dealer's map); `null` for the plain map. */
export function useDealerMap(handle: string, society: string, index: MapIndex | null): Dealer | null | undefined {
  const [got, setGot] = useState<{ stock: MyPlots; kit: Kit } | null>(null);
  const [plain, setPlain] = useState(!handle);
  const [hits, setHits] = useState<ReadonlyMap<string, Hit>>(new Map());
  const stock = got?.stock;
  useEffect(() => {
    if (!handle) return;
    const ctrl = new AbortController();
    fetchMyPlots(handle, ctrl.signal)
      .then((d) => (d.map && d.plots.some((c) => c.society === society) ? Promise.all([import("./kit"), import("@/pages/plot/DealerBar")])
        .then(([kit, bar]) => !ctrl.signal.aborted && setGot({ stock: d, kit: { ...kit, DealerBar: bar.default } })) : setPlain(true)))
      .catch(() => !ctrl.signal.aborted && setPlain(true));
    return () => ctrl.abort();
  }, [handle, society]);
  useEffect(() => void (got && got.kit.sendDealerOpen(handle)), [got, handle]);
  // Each plotted card is found through the same search files as `?plot=`; a miss counts on its block's stamp.
  useEffect(() => {
    if (!stock || !index) return;
    let live = true;
    const codes = [...new Set(stock.plots.filter((c) => c.plot && c.society === society).map((c) => c.plot!))];
    Promise.all(codes.map((code) => findPlot(index, code).catch(() => null))).then((found) => {
      if (live) setHits(new Map(found.flatMap((h, i) => (h ? [[codes[i], h] as const] : []))));
    });
    return () => { live = false; };
  }, [stock, index, society]);
  const dealer = useMemo(() => (got && index ? { ...got, layer: got.kit.layout(index.outlines, got.stock.plots, hits, society) } : null), [got, index, hits, society]);
  return dealer ?? (plain ? null : undefined);
}
