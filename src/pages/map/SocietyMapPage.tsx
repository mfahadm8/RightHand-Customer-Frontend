import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Navigation, Search } from "lucide-react";
import ErrorBoundary from "@/components/shared/ErrorBoundary";
import { useLang } from "@/i18n/useLang";
import { track } from "@/tracking/track";
import PageStatus from "@/pages/listing/components/PageStatus";
import type { PlotSnapshot } from "@/pages/plot/plotData";
import type { Focus, Picked } from "@/pages/plot/MapCanvas";
import { centreOf, fetchIndex, type MapIndex } from "@/pages/plot/societyMap";
import { blockBounds, blockName, searchPlots, type Hit } from "./societyIndex";

/** Leaflet and the map files load after the page shows (spec 0025). */
const MapCanvas = lazy(() => import("@/pages/plot/MapCanvas"));

type State = { kind: "loading" } | { kind: "ready"; index: MapIndex; plot: PlotSnapshot } | { kind: "error" };
const SAFE = /^[a-z0-9-]{1,60}$/;
const chip = (on: boolean) => `h-11 shrink-0 rounded-full px-3.5 text-sm font-semibold shadow ${on ? "bg-neutral-900 text-white" : "bg-white text-neutral-900"}`;

/** Spec 0050: the whole society map for anyone, `/map/<society>`: plot-number search, block
 * chips, the plan's colours with a strength slider, and a tapped plot's number, size and directions. */
const SocietyMapPage = () => {
  const { society = "" } = useParams();
  const { lang, t, dir } = useLang();
  const [state, setState] = useState<State>({ kind: "loading" });
  const [picked, setPicked] = useState<Picked | null>(null);
  const [failed, setFailed] = useState(false);
  const [focus, setFocus] = useState<Focus | null>(null);
  const [block, setBlock] = useState("");
  const [opacity, setOpacity] = useState(0.45);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [legend, setLegend] = useState<{ fill: string; label: string }[]>([]);
  const fail = useCallback(() => setFailed(true), []); // stable, or the map would be rebuilt on every render

  useEffect(() => {
    let live = true;
    const url = `/m/${society}/map.json`;
    if (!SAFE.test(society)) return setState({ kind: "error" });
    fetchIndex(url).then((index) => {
      const centroid = centreOf(index);
      if (!live) return;
      if (!centroid) return setState({ kind: "error" });
      document.title = t("plot.map.title", { society: index.society.name });
      track("page_open", { listing_code: `map-${society}`, source: null });
      setState({ kind: "ready", index, plot: {
        code: "", society: index.society.name, block: "", street: null, plot_no: "", size: null, dim: null, features: [],
        distances_m: {}, centroid, outline: [], business: null, disclaimer: "", possession: null, directions: null, map_url: url,
        imagery: { tile_url: "", attribution: "Esri", versions: [] },
      } });
    }, () => live && setState({ kind: "error" }));
    return () => { live = false; };
  }, [society, t]);

  const index = state.kind === "ready" ? state.index : null;
  const blocks = useMemo(() => (index ? [...new Set(index.tiles.flatMap((x) => (x as { b?: string[] }).b ?? []))].sort() : []), [index]);
  useEffect(() => {
    if (!index) return;
    let live = true;
    searchPlots(index, query).then((rows) => live && setHits(rows), () => live && setHits([]));
    return () => { live = false; };
  }, [index, query]);

  if (state.kind === "loading") return <div className="p-4"><PageStatus busy title={t("plot.map.loading")} /></div>;
  if (state.kind === "error" || !index) return <div className="p-4"><PageStatus title={t("map.notFound")} /></div>;
  const goBlock = (b: string) => (setBlock(b), setFocus({ key: Date.now(), block: !!b, bounds: blockBounds(index, b) }));
  const goPlot = (h: Hit) => (setQuery(""), setHits([]), setFocus({ key: Date.now(), at: { ll: h.ll, name: `${h.b}-${h.n}`, size: h.s } }));

  return (
    <div lang={lang} dir={dir} className="fixed inset-0 flex flex-col bg-neutral-900">
      <h1 className="px-4 py-2 font-bold text-white">{t("plot.map.title", { society: state.plot.society })}</h1>
      <div className="relative flex-1 bg-neutral-700">
        {failed ? <p role="alert" className="absolute inset-x-4 top-1/3 text-center text-sm text-white">{t("plot.map.failed")}</p> : (
          <ErrorBoundary fallback={<p role="alert" className="p-4 text-white">{t("plot.map.failed")}</p>}>
            <Suspense fallback={<p role="status" className="absolute inset-x-0 top-1/3 text-center text-sm text-white">{t("plot.map.loading")}</p>}>
              <MapCanvas plot={state.plot} onPick={setPicked} onFail={fail} home={0} opacity={opacity} focus={focus} onLegend={setLegend} />
            </Suspense>
          </ErrorBoundary>
        )}
        <div className="absolute inset-x-2 top-2 z-[500] flex flex-col gap-1.5 sm:max-w-md">
          <label className="flex h-12 items-center gap-2 rounded-xl bg-white px-3 shadow">
            <Search aria-hidden="true" className="h-5 w-5 text-neutral-500" />
            <span className="sr-only">{t("map.search")}</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} inputMode="search" placeholder={t("map.search")}
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none" data-testid="map-search" />
          </label>
          {query.trim() && (
            <ul className="max-h-64 overflow-y-auto rounded-xl bg-white shadow" data-testid="map-hits">
              {hits.length === 0 && <li className="px-3 py-3 text-sm text-neutral-500">{t("map.noHits")}</li>}
              {hits.map((h) => (
                <li key={h.c}>
                  <button type="button" onClick={() => goPlot(h)} className="flex min-h-11 w-full items-center justify-between gap-2 px-3 text-start text-sm">
                    <span className="font-bold">{t("plot.title", { no: `${h.b}-${h.n}` })}</span>
                    <span className="text-neutral-500">{[blockName(h.b), h.s].filter(Boolean).join(" · ")}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <nav aria-label={t("map.blocks")} className="flex gap-1.5 overflow-x-auto pb-1">
            <button type="button" aria-pressed={!block} onClick={() => goBlock("")} className={chip(!block)}>{t("map.allBlocks")}</button>
            {blocks.map((b) => (
              <button key={b} type="button" aria-pressed={block === b} onClick={() => goBlock(b)} className={chip(block === b)}>{blockName(b)}</button>
            ))}
          </nav>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-white px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="min-w-0 flex-1">
          {picked ? (
            <>
              <p className="font-bold">{t("plot.title", { no: picked.name })}</p>
              {picked.size && <p className="text-xs text-neutral-500">{picked.size}</p>}
            </>
          ) : <p className="text-xs text-neutral-500">{t("map.tap")}</p>}
          {legend.length > 0 && (
            <ul aria-label={t("map.colours")} className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-neutral-700">
              {legend.map((l) => (
                <li key={l.fill} className="flex items-center gap-1">
                  <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm border border-neutral-300" style={{ background: l.fill }} />{l.label}
                </li>
              ))}
            </ul>
          )}
          <label className="mt-1 flex items-center gap-2 text-xs text-neutral-600">
            {t("map.colours")}
            <input type="range" min={0} max={0.9} step={0.05} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-28" />
          </label>
        </div>
        {picked && (
          <a href={picked.go} target="_blank" rel="noopener noreferrer" data-testid="map-directions"
            className="flex min-h-12 shrink-0 items-center gap-1.5 rounded-xl border-[1.5px] border-neutral-900 px-3 text-sm font-bold">
            <Navigation aria-hidden="true" className="h-4 w-4" />{t("plot.directions")}
          </a>
        )}
      </div>
    </div>
  );
};

export default SocietyMapPage;
