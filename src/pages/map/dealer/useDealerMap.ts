/** Spec 0053: the dealer's stock for `/map/<society>/<handle>`. No stock file, or one without
 * `map: true`, leaves the plain public map (no events, as spec 0051 says for `/map/<society>`).
 * The dealer's components (`kit.ts`) load only after the stock file says `map: true`. */
import { useEffect, useMemo, useState } from "react";
import { fetchMyPlots, type MyPlots } from "@/pages/dealer/myPlots";
import type { MapIndex } from "@/pages/plot/societyMap";
import { findPlot, type Hit } from "../societyIndex";
import type { Layer } from "./dealerMap";
import type * as KitModule from "./kit";

export type Kit = typeof KitModule;
export interface Dealer { stock: MyPlots; layer: Layer; kit: Kit }

export function useDealerMap(handle: string, society: string, index: MapIndex | null): Dealer | null {
  const [got, setGot] = useState<{ stock: MyPlots; kit: Kit } | null>(null);
  const [hits, setHits] = useState<ReadonlyMap<string, Hit>>(new Map());
  const stock = got?.stock;
  useEffect(() => {
    if (!handle) return;
    const ctrl = new AbortController();
    fetchMyPlots(handle, ctrl.signal)
      .then((d) => (d.map ? import("./kit").then((kit) => !ctrl.signal.aborted && setGot({ stock: d, kit })) : undefined))
      .catch(() => {});
    return () => ctrl.abort();
  }, [handle]);
  useEffect(() => void (got && got.kit.withBeacon((b) => b.sendOpen({ d: handle }))), [got, handle]);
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
  return useMemo(() => (got && index ? { ...got, layer: got.kit.layout(index.outlines, got.stock.plots, hits, society) } : null), [got, index, hits, society]);
}
