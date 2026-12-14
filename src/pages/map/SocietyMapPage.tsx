import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Search, Share2 } from "lucide-react";
import ErrorBoundary from "@/components/shared/ErrorBoundary";
import { useLang } from "@/i18n/useLang";
import PageStatus from "@/pages/listing/components/PageStatus";
import type { PlotSnapshot } from "@/pages/plot/plotData";
import type { Focus, Picked } from "@/pages/plot/MapCanvas";
import { centreOf, fetchIndex, KIND_COLOURS, type MapIndex } from "@/pages/plot/societyMap";
import { isMaking } from "@/pages/plot/make/scene";
import DealerBar from "@/pages/plot/DealerBar";
import { send, sharePage } from "@/tracking/beacon";
import DealerActions from "./dealer/DealerActions";
import DealerSheet, { type Open } from "./dealer/DealerSheet";
import { placeName, priceText, type DealerMarks } from "./dealer/dealerMap";
import { useDealerMap } from "./dealer/useDealerMap";
import PlotSheet, { Dot } from "./PlotSheet";
import { blockBounds, blockName, findPlot, kindName, searchPlots, sheetRow, snapshotOf, type Hit } from "./societyIndex";

/** Leaflet and the map files load after the page shows (spec 0025). */
const MapCanvas = lazy(() => import("@/pages/plot/MapCanvas"));
const MakeImages = lazy(() => import("@/pages/plot/make/MakeImages")); // only when a picture is asked for
const DealerPicture = lazy(() => import("./dealer/DealerPicture")); // spec 0053: only on Save picture

type State = { kind: "loading" } | { kind: "ready"; index: MapIndex; plot: PlotSnapshot } | { kind: "error" };
const SAFE = /^[a-z0-9-]{1,60}$/;
const chip = (on: boolean) => `h-11 shrink-0 rounded-full px-3.5 text-sm font-semibold shadow ${on ? "bg-neutral-900 text-white" : "bg-white text-neutral-900"}`;

/** Spec 0050: the whole society map for anyone, `/map/<society>`: plot-number search, block
 * chips, the plan's colours with a strength slider, and a tapped plot's number, size and directions. */
/** The URL fragment, kept current: `#make` opens the share pictures, "#" goes back (as on the plot page). */
function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

const SocietyMapPage = () => {
  const { society = "", handle = "" } = useParams();
  const { lang, t, dir, locale } = useLang();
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
  const [sheet, setSheet] = useState<Open | null>(null);
  const pick = useCallback((p: Picked | null) => (p && setSheet(null), setPicked(p)), []);

  useEffect(() => {
    let live = true;
    const url = `/m/${society}/map.json`;
    if (!SAFE.test(society)) return setState({ kind: "error" });
    fetchIndex(url).then((index) => {
      const centroid = centreOf(index);
      if (!live) return;
      if (!centroid) return setState({ kind: "error" });
      document.title = t("plot.map.title", { society: index.society.name });
      setState({ kind: "ready", index, plot: {
        code: "", society: index.society.name, block: "", street: null, plot_no: "", size: null, dim: null, features: [],
        distances_m: {}, centroid, outline: [], business: null, disclaimer: "", possession: null, directions: null, map_url: url,
        imagery: { tile_url: "", attribution: "Esri", versions: [] },
      } });
    }, () => live && setState({ kind: "error" }));
    return () => { live = false; };
  }, [society, t]);

  const index = state.kind === "ready" ? state.index : null;
  // Spec 0051: the public map sends no events (no dealer, no `d`). Spec 0053: a Gold dealer's map
  // (`/map/<society>/<handle>` with `map: true` in the stock file) sends them with `d`.
  const dealer = useDealerMap(handle, society, index);
  const marks = useMemo((): DealerMarks | null => {
    if (!dealer) return null;
    const { name, phone_display: phone } = dealer.stock.business;
    return {
      name, phone,
      stamps: dealer.layer.stamps.map((s) => ({ key: s.b, ll: s.ll, more: s.extra, label: t("dmap.stampLabel", { name, phone, place: placeName(s.b) }) })),
      pins: dealer.layer.pins.map((p) => ({ key: p.card.code, ll: p.ll, text: priceText(p.card, t, locale) })),
      onStamp: (b) => (setFocus({ key: Date.now(), clear: true }), setSheet({ kind: "block", b })),
      onPin: (code) => {
        const plot = dealer.layer.pins.find((p) => p.card.code === code)?.card.plot;
        if (plot) send("plot", { p2: plot });
        setFocus({ key: Date.now(), clear: true });
        setSheet({ kind: "pin", code });
      },
    };
  }, [dealer, t, locale]);
  const blocks = useMemo(() => (index ? [...new Set(index.tiles.flatMap((x) => (x as { b?: string[] }).b ?? []))].sort() : []), [index]);
  const kinds = useMemo(() => [...new Set(index?.landmarks.map((m) => m.kind) ?? [])], [index]);
  const snap = useMemo(() => (index && picked ? snapshotOf(index, state.kind === "ready" ? state.plot.map_url ?? "" : "", picked) : null), [index, picked, state]);
  // Spec 0053: a dealer map opens on the whole society, so every stamp shows (unless a link names a plot).
  const shown = useRef(false);
  useEffect(() => {
    if (!dealer || !index || shown.current || new URLSearchParams(window.location.search).has("plot")) return;
    shown.current = true;
    setFocus({ key: Date.now(), bounds: index.outlines.flatMap((o) => o.hull.map(([lng, lat]) => [lat, lng] as [number, number])) });
  }, [dealer, index]);
  const hash = useHash();
  const making = isMaking(hash);
  // A shared link (`?plot=<code>`, from righthand.pk's Share and Open map) opens on that plot.
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("plot");
    if (!index || !code) return;
    let live = true;
    findPlot(index, code).then((h) => live && h && setFocus({ key: Date.now(), at: { ll: h.ll, name: `${h.b}-${h.n}`, size: h.s, code: h.c } }), () => {});
    return () => { live = false; };
  }, [index]);
  useEffect(() => {
    if (!index) return;
    let live = true;
    searchPlots(index, query).then((rows) => live && setHits(rows), () => live && setHits([]));
    return () => { live = false; };
  }, [index, query]);

  if (state.kind === "loading") return <div className="p-4"><PageStatus busy title={t("plot.map.loading")} /></div>;
  if (state.kind === "error" || !index) return <div className="p-4"><PageStatus title={t("map.notFound")} /></div>;
  const goBlock = (b: string) => (setBlock(b), setFocus({ key: Date.now(), block: !!b, bounds: blockBounds(index, b) }));
  const goPlot = (h: Hit) => (setQuery(""), setHits([]), setFocus({ key: Date.now(), at: { ll: h.ll, name: `${h.b}-${h.n}`, size: h.s, code: h.c } }));

  return (
    <div lang={lang} dir={dir} className="fixed inset-0 flex flex-col bg-neutral-900">
      <h1 className={dealer ? "sr-only" : "px-4 py-2 font-bold text-white"}>{t("plot.map.title", { society: state.plot.society })}</h1>
      {dealer && (
        <DealerBar business={dealer.stock.business} society={state.plot.society} t={t}>
          <DealerActions dealer={dealer} society={state.plot.society} t={t} onMore={() => setSheet({ kind: "more" })} />
        </DealerBar>
      )}
      <div className="relative flex-1 bg-neutral-700">
        {failed ? <p role="alert" className="absolute inset-x-4 top-1/3 text-center text-sm text-white">{t("plot.map.failed")}</p> : (
          <ErrorBoundary fallback={<p role="alert" className="p-4 text-white">{t("plot.map.failed")}</p>}>
            <Suspense fallback={<p role="status" className="absolute inset-x-0 top-1/3 text-center text-sm text-white">{t("plot.map.loading")}</p>}>
              <MapCanvas plot={state.plot} onPick={pick} onFail={fail} home={0} opacity={opacity} focus={focus} onLegend={setLegend} dealer={marks} />
            </Suspense>
          </ErrorBoundary>
        )}
        <div className="absolute inset-x-2 top-2 z-[500] flex flex-col gap-1.5">
          <label className="flex h-12 items-center gap-2 rounded-xl bg-white px-3 shadow sm:max-w-md">
            <Search aria-hidden="true" className="h-5 w-5 text-neutral-500" />
            <span className="sr-only">{t("map.search")}</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} inputMode="search" placeholder={t("map.search")}
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none" data-testid="map-search" />
          </label>
          {query.trim() && (
            <ul className="max-h-64 overflow-y-auto rounded-xl bg-white shadow sm:max-w-md" data-testid="map-hits">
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
          <nav aria-label={t("map.blocks")} className={`${query.trim() ? "hidden" : "flex"} gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap`}>
            <button type="button" aria-pressed={!block} onClick={() => goBlock("")} className={chip(!block)}>{t("map.allBlocks")}</button>
            {blocks.map((b) => (
              <button key={b} type="button" aria-pressed={block === b} onClick={() => goBlock(b)} className={chip(block === b)}>{blockName(b)}</button>
            ))}
          </nav>
        </div>
      </div>
      <div className="bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {sheet && dealer ? <DealerSheet open={sheet} dealer={dealer} society={state.plot.society} t={t} locale={locale} onClose={() => setSheet(null)} />
          : picked ? <PlotSheet picked={picked} index={index} mapUrl={state.plot.map_url ?? ""} t={t} onShare={() => (window.location.hash = "make")} onClose={() => setFocus({ key: Date.now(), clear: true })} />
          : <p className="py-1 text-xs text-neutral-500">{t("map.tap")}</p>}
        {dealer && !sheet && !picked && (
          <button type="button" onClick={() => sharePage(document.title)} data-testid="dealer-share" className={`${sheetRow} w-full gap-1.5`}>
            <Share2 aria-hidden="true" className="h-4 w-4" />{t("dmap.shareMap")}
          </button>
        )}
        <details data-testid="map-key">
          <summary className={sheetRow}>{t("map.key")}</summary>
          <ul aria-label={t("map.colours")} className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-neutral-700">
            {legend.map((l) => <li key={l.fill} className="flex items-center gap-1"><Dot fill={l.fill} />{l.label}</li>)}
            {kinds.map((k) => <li key={k} className="flex items-center gap-1"><Dot fill={KIND_COLOURS[k]} round />{kindName(t, k)}</li>)}
          </ul>
          <label className="mt-1 flex min-h-11 items-center gap-2 text-xs text-neutral-600">
            {t("map.colours")}
            <input type="range" min={0} max={0.9} step={0.05} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-32" />
          </label>
        </details>
      </div>
      {hash === "#picture" && dealer && (
        <div className="fixed inset-0 z-[1000] overflow-y-auto bg-white pb-6">
          <Suspense fallback={<p role="status" className="p-4 text-sm">{t("dmap.pic.loading")}</p>}>
            <DealerPicture index={index} dealer={dealer} t={t} locale={locale} />
          </Suspense>
        </div>
      )}
      {making && snap && (
        <div className="fixed inset-0 z-[1000] overflow-y-auto bg-white pb-6">
          <Suspense fallback={<p role="status" className="p-4 text-sm">{t("plot.make.loading")}</p>}>
            <MakeImages plot={snap} t={t} locale={locale} back={t("map.back")} />
          </Suspense>
        </div>
      )}
    </div>
  );
};

export default SocietyMapPage;
