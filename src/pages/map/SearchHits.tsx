/** Spec 0050: the plot-number search results under the map's search box. Loaded once the buyer
 * types, so the map's first paint does not wait for it. */
import { useEffect, useState } from "react";
import type { Translate } from "@/i18n/i18n";
import type { MapIndex } from "@/pages/plot/societyMap";
import { blockName, searchPlots, type Hit } from "./societyIndex";

interface Props { index: MapIndex; query: string; t: Translate; onPick: (h: Hit) => void }

export default function SearchHits({ index, query, t, onPick }: Props) {
  const [hits, setHits] = useState<Hit[]>([]);
  useEffect(() => {
    let live = true;
    searchPlots(index, query).then((rows) => live && setHits(rows), () => live && setHits([]));
    return () => { live = false; };
  }, [index, query]);
  return (
    <ul className="max-h-64 overflow-y-auto rounded-xl bg-white shadow sm:max-w-md" data-testid="map-hits">
      {hits.length === 0 && <li className="px-3 py-3 text-sm text-neutral-500">{t("map.noHits")}</li>}
      {hits.map((h) => (
        <li key={h.c}>
          <button type="button" onClick={() => onPick(h)} className="flex min-h-11 w-full items-center justify-between gap-2 px-3 text-start text-sm">
            <span className="font-bold">{t("plot.title", { no: `${h.b}-${h.n}` })}</span>
            <span className="text-neutral-500">{[blockName(h.b, index.blocks), h.s].filter(Boolean).join(" · ")}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
