/** Spec 0053: the dealer's stock for `/map/<society>/<handle>`. No stock file, or one without
 * `map: true`, leaves the plain public map (no events, as spec 0051 says for `/map/<society>`). */
import { useEffect, useMemo, useState } from "react";
import { fetchMyPlots, type MyPlots } from "@/pages/dealer/myPlots";
import type { MapIndex } from "@/pages/plot/societyMap";
import { sendOpen } from "@/tracking/beacon";
import { findPlot, type Hit } from "../societyIndex";
import { layout, type Layer } from "./dealerMap";

export interface Dealer { stock: MyPlots; layer: Layer }

export function useDealerMap(handle: string, society: string, index: MapIndex | null): Dealer | null {
  const [stock, setStock] = useState<MyPlots | null>(null);
  const [hits, setHits] = useState<ReadonlyMap<string, Hit>>(new Map());
  useEffect(() => {
    if (!handle) return;
    const ctrl = new AbortController();
    fetchMyPlots(handle, ctrl.signal).then((d) => !ctrl.signal.aborted && d.map && setStock(d), () => {});
    return () => ctrl.abort();
  }, [handle]);
  useEffect(() => (stock ? sendOpen({ d: handle }) : undefined), [stock, handle]);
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
  return useMemo(() => (stock && index ? { stock, layer: layout(index.outlines, stock.plots, hits, society) } : null), [stock, index, hits, society]);
}
