import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import ErrorBoundary from "@/components/shared/ErrorBoundary";
import { withStrings } from "@/i18n/i18n";
import { useLang } from "@/i18n/useLang";
import PageStatus from "@/pages/listing/components/PageStatus";
import { dealerSignupUrl } from "@/config/site";
import { signedIn } from "./login";
import { spendOne } from "./uses";
import type { PlotSnapshot } from "@/pages/plot/plotData";
import type { Focus, Picked } from "@/pages/plot/MapCanvas";
import { centreOf, fetchIndex, KIND_COLOURS, type MapIndex } from "@/pages/plot/societyMap";
import { isMaking } from "@/pages/plot/make/isMaking";
import type { Open } from "./dealer/DealerSheet";
import type { DealerMarks } from "./dealer/dealerMap";
import { useDealerMap, type Dealer } from "./dealer/useDealerMap";
import { OFFICE } from "@/pages/office/host";
import Dot from "./Dot";
import { SearchIcon } from "./mapIcons";
import { usePublicMap } from "./public/usePublicMap";
import { useSharedBy } from "./sharedBy";
import { blockBounds, blockName, findPlot, kindName, sheetRow, snapshotOf, type Hit } from "./societyIndex";

/** Leaflet and the map files load after the page shows (spec 0025). */
const MapCanvas = lazy(() => import("@/pages/plot/MapCanvas"));
const MakeImages = lazy(withStrings(() => import("@/pages/plot/make/MakeImages"))); // only when a picture is asked for
const PlotSheet = lazy(withStrings(() => import("./PlotSheet"))); // only once a plot is tapped
const MapHeader = lazy(() => import("./MapHeader")); // not on a dealer's map, which has the dealer bar instead
const SearchHits = lazy(withStrings(() => import("./SearchHits"))); // only once the buyer types
const ShareModal = lazy(withStrings(() => import("./ShareModal"))); // spec 0064: only on the first Share
const SignInModal = lazy(withStrings(() => import("./SignInModal")));
const SharedByBar = lazy(() => import("./SharedByBar")); // backend spec 0067: only a Gold dealer's shared link

type State = { kind: "loading" } | { kind: "ready"; index: MapIndex; plot: PlotSnapshot } | { kind: "error" };
const SAFE = /^[a-z0-9-]{1,60}$/;
const chip = (on: boolean) => `h-11 shrink-0 rounded-full px-3.5 text-sm font-semibold shadow ${on ? "bg-neutral-900 text-white" : "bg-white text-neutral-900"}`;

/** Spec 0050: the whole society map for anyone, `/<society>`: plot-number search, block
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
  const { search } = useLocation();
  const { lang, t, dir, locale } = useLang();
  const [state, setState] = useState<State>({ kind: "loading" });
  const [picked, setPicked] = useState<Picked | null>(null);
  const [failed, setFailed] = useState(false);
  const [focus, setFocus] = useState<Focus | null>(null);
  const [block, setBlock] = useState("");
  const [opacity, setOpacity] = useState(0.45);
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<"share" | "signin" | null>(null); // spec 0064
  const [legend, setLegend] = useState<{ fill: string; label: string }[]>([]);
  const fail = useCallback(() => setFailed(true), []); // stable, or the map would be rebuilt on every render
  const [sheet, setSheet] = useState<(Open & { d?: Dealer }) | null>(null);
  // The address names the plot on screen, so a copied link opens on it (not the first one opened).
  // Stable, like `fail`: a new function each render rebuilt the map on every render (2026-12-15).
  const pick = useCallback((p: Picked | null) => {
    if (p) setSheet(null);
    setPicked(p);
    const q = new URLSearchParams(window.location.search);
    if (p?.code) q.set("plot", p.code); else q.delete("plot");
    window.history.replaceState(null, "", `${window.location.pathname}${q.size ? `?${q}` : ""}${window.location.hash}`);
  }, []);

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
  // (`/<society>/<handle>` with `map: true` in the stock file) sends them with `d`.
  // Spec 0057: on an office host, `/<society>` has every office dealer's layer (`ds`); `dealer` is a dealer link's one.
  const found = useDealerMap(handle, society, index);
  const ds = Array.isArray(found) ? found : null;
  const dealer = found === undefined ? undefined : handle ? ds?.[0] ?? null : null;
  // Backend spec 0067: a Gold dealer's shared plot link (`?plot=&by=`) brings their bar onto the plain map.
  const by = useSharedBy(search, Boolean(handle || OFFICE));
  const marks = useMemo((): DealerMarks | null => {
    if (!ds) return null;
    const { placeName, priceText, addDealerMarks } = ds[0].kit;
    /** Keys are `<dealer>|<block or card>`, so each tap opens its own dealer's sheet. */
    const at = (key: string) => [ds[parseInt(key)], key.slice(key.indexOf("|") + 1)] as const;
    const m: Omit<DealerMarks, "draw"> = {
      stamps: ds.flatMap((d, i) => {
        const { name, phone_display: phone } = d.stock.business;
        return d.layer.stamps.filter((s) => handle || s.cards.length + s.extra) // an office dealer stamps only where it has listings
          .map((s) => ({ key: `${i}|${s.b}`, ll: s.ll, more: s.extra, name, phone, label: t("dmap.stampLabel", { name, phone, place: placeName(s.b) }) }));
      }),
      pins: ds.flatMap((d, i) => d.layer.pins.map((p) => ({ key: `${i}|${p.card.code}`, ll: p.ll, text: priceText(p.card, t, locale) }))),
      onStamp: (key) => {
        const [d, b] = at(key);
        setFocus({ key: Date.now(), clear: true });
        setSheet({ kind: "block", b, d });
      },
      onPin: (key) => {
        const [d, code] = at(key);
        const plot = d.layer.pins.find((p) => p.card.code === code)?.card.plot;
        if (plot) d.kit.withBeacon((b) => b.send("plot", { p2: plot, d: d.handle }));
        setFocus({ key: Date.now(), clear: true });
        setSheet({ kind: "pin", code, d });
      },
    };
    return { ...m, draw: (L, map) => addDealerMarks(L, map, m) };
  }, [ds, handle, t, locale]);
  // Spec 0054: other Gold dealers' public listings, on the plain map only (a dealer link or office shows its own).
  const pub = usePublicMap(society, index, !handle && !OFFICE);
  const pubMarks = useMemo(() => pub && pub.kit.publicMarks(pub.pins, t, locale, (code) => (setFocus({ key: Date.now(), clear: true }), setSheet({ kind: "pin", code }))), [pub, t, locale]);
  const blocks = useMemo(() => (index ? [...new Set(index.tiles.flatMap((x) => (x as { b?: string[] }).b ?? []))].sort() : []), [index]);
  const kinds = useMemo(() => [...new Set(index?.landmarks.map((m) => m.kind) ?? [])], [index]);
  const snap = useMemo(() => (index && picked ? snapshotOf(index, state.kind === "ready" ? state.plot.map_url ?? "" : "", picked) : null), [index, picked, state]);
  // Spec 0053: a dealer map opens on the whole society, so every stamp shows (unless a link names a plot).
  const shown = useRef(false);
  useEffect(() => {
    if (!ds || !index || shown.current || new URLSearchParams(window.location.search).has("plot")) return;
    shown.current = true;
    setFocus({ key: Date.now(), bounds: index.outlines.flatMap((o) => o.hull.map(([lng, lat]) => [lat, lng] as [number, number])) });
  }, [ds, index]);
  const hash = useHash();
  const sd = sheet?.d ?? dealer, kit = ds?.[0].kit; // the open sheet's dealer; the kit every dealer shares
  const making = isMaking(hash);
  // A shared link (`?plot=<code>`, from righthand.pk's Share and Open map) opens on that plot.
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("plot");
    if (!index || !code) return;
    let live = true;
    findPlot(index, code).then((h) => live && h && setFocus({ key: Date.now(), at: { ll: h.ll, name: `${h.b}-${h.n}`, size: h.s, code: h.c } }), () => {});
    return () => { live = false; };
  }, [index]);

  if (state.kind === "loading") return <div className="p-4"><PageStatus busy title={t("plot.map.loading")} /></div>;
  if (found === "off") return <div className="p-4"><PageStatus title={t("office.notActive")} /></div>;
  if (state.kind === "error" || !index) return <div className="p-4"><PageStatus title={t("map.notFound")} /></div>;
  const goBlock = (b: string) => (setBlock(b), setFocus({ key: Date.now(), block: !!b, bounds: blockBounds(index, b) }));
  // Spec 0064: on the public map, 5 free searches and shares a month, then sign in (a dealer's own page is open).
  const allowed = () => Boolean(dealer) || signedIn() || spendOne() || (setModal("signin"), false);
  const goPlot = (h: Hit) => {
    setQuery("");
    if (!allowed()) return;
    setFocus({ key: Date.now(), at: { ll: h.ll, name: `${h.b}-${h.n}`, size: h.s, code: h.c } });
  };

  const title = t("plot.map.title", { society: state.plot.society });
  const plainTitle = <h1 className="flex min-h-12 items-center ps-14 font-bold text-white">{title}</h1>;

  return (
    <div lang={lang} dir={dir} className="fixed inset-0 flex flex-col bg-neutral-900">
      {dealer ? (<>
        <h1 className="sr-only">{title}</h1>
        <dealer.kit.DealerBar business={dealer.stock.business} society={state.plot.society} t={t}>
          <dealer.kit.DealerActions dealer={dealer} society={state.plot.society} t={t} onMore={() => setSheet({ kind: "more" })} />
        </dealer.kit.DealerBar>
      </>) : by ? (<>
        <h1 className="sr-only">{title}</h1>
        <Suspense fallback={plainTitle}><SharedByBar by={by} society={state.plot.society} t={t} /></Suspense>
      </>) : dealer === undefined || by === undefined ? plainTitle /* a dealer link waits for its file before loading a header it may not need */
        : <Suspense fallback={plainTitle}><MapHeader title={title} t={t} back /></Suspense>}
      <div className="relative flex-1 bg-neutral-700">
        {failed ? <p role="alert" className="absolute inset-x-4 top-1/3 text-center text-sm text-white">{t("plot.map.failed")}</p> : (
          <ErrorBoundary fallback={<p role="alert" className="p-4 text-white">{t("plot.map.failed")}</p>}>
            <Suspense fallback={<p role="status" className="absolute inset-x-0 top-1/3 text-center text-sm text-white">{t("plot.map.loading")}</p>}>
              <MapCanvas plot={state.plot} onPick={pick} onFail={fail} home={0} opacity={opacity} focus={focus} onLegend={setLegend} dealer={marks ?? pubMarks} />
            </Suspense>
          </ErrorBoundary>
        )}
        <div className="absolute inset-x-2 top-2 z-[500] flex flex-col gap-1.5">
          <label className="flex h-12 items-center gap-2 rounded-xl bg-white px-3 shadow sm:max-w-md">
            <SearchIcon className="h-5 w-5 text-neutral-500" />
            <span className="sr-only">{t("map.search")}</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} inputMode="search" placeholder={t("map.search")}
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none" data-testid="map-search" />
          </label>
          {query.trim() && (
            <Suspense fallback={null}><SearchHits index={index} query={query} t={t} onPick={goPlot} /></Suspense>
          )}
          <nav aria-label={t("map.blocks")} className={`${query.trim() ? "hidden" : "flex"} gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap`}>
            <button type="button" aria-pressed={!block} onClick={() => goBlock("")} className={chip(!block)}>{t("map.allBlocks")}</button>
            {blocks.map((b) => (
              <button key={b} type="button" aria-pressed={block === b} onClick={() => goBlock(b)} className={chip(block === b)}>{blockName(b, index.blocks)}</button>
            ))}
          </nav>
        </div>
      </div>
      <div className="bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {sheet && (sd || pub) ? (
          <Suspense fallback={<p role="status" className="py-1 text-xs text-neutral-500">{t("mine.loading")}</p>}>
            {sd ? <sd.kit.DealerSheet open={sheet} dealer={sd} society={state.plot.society} t={t} locale={locale} onClose={() => setSheet(null)} />
              : pub && <pub.kit.PublicSheet open={sheet} pins={pub.pins} t={t} locale={locale} onClose={() => setSheet(null)} />}
          </Suspense>
        )
          : picked ? (
            <Suspense fallback={<p role="status" className="py-1 text-xs text-neutral-500">{t("plot.loading")}</p>}>
              <PlotSheet picked={picked} index={index} mapUrl={state.plot.map_url ?? ""} t={t} onShare={() => allowed() && setModal("share")} onClose={() => setFocus({ key: Date.now(), clear: true })} />
            </Suspense>
          )
          : <p className="py-1 text-xs text-neutral-500">{t("map.tap")}</p>}
        {kit && !sheet && !picked && (
          <kit.DealerShare t={t} />
        )}
        {/* The key steps aside while a plot is open, to keep the sheet short. */}
        <details data-testid="map-key" hidden={!!picked}>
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
            <dealer.kit.DealerPicture index={index} dealer={dealer} t={t} locale={locale} />
          </Suspense>
        </div>
      )}
      {modal && (
        <Suspense fallback={<ModalLoading label={t("plot.loading")} />}>
          {modal === "share" && snap && picked ? <ShareModal plot={snap} name={picked.name} society={index.society.id} t={t} locale={locale} onClose={() => setModal(null)} />
            : modal === "signin" && <SignInModal t={t} onClose={() => setModal(null)} />}
        </Suspense>
      )}
      {making && snap && (
        <div className="fixed inset-0 z-[1000] overflow-y-auto bg-white pb-6">
          <Suspense fallback={<p role="status" className="p-4 text-sm">{t("plot.make.loading")}</p>}>
            <MakeImages plot={snap} t={t} locale={locale} back={t("map.back")} signup={ds ? undefined : dealerSignupUrl(snap.code)} onMap />
          </Suspense>
        </div>
      )}
    </div>
  );
};

/** A fresh page per society (and dealer), so a switch starts clean (no picked plot or block from the last one). */
const SocietyMapRoute = () => {
  const { society = "", handle = "" } = useParams();
  return <SocietyMapPage key={`${society}/${handle}`} />;
};

export default SocietyMapRoute;

/** Spec 0064: while a pop-up's code loads on a slow phone, its shape already shows. */
function ModalLoading({ label }: { label: string }) {
  const bone = "rounded-lg bg-neutral-200 motion-safe:animate-pulse";
  return (
    <div role="status" aria-label={label} data-testid="modal-loading" className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-2">
      <div className="w-full max-w-sm space-y-3 rounded-xl bg-white p-6">
        <div className={`h-6 w-1/2 ${bone}`} />
        <div className={`h-12 w-full ${bone}`} />
        <div className={`h-12 w-full ${bone}`} />
      </div>
    </div>
  );
}
