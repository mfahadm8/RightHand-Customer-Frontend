import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Map as MapIcon, MessageCircle, Navigation, Phone, Share2 } from "lucide-react";
import { useLang } from "@/i18n/useLang";
import type { Translate } from "@/i18n/i18n";
import { DEALER_SIGNUP_URL } from "@/config/site";
import { childCode, send, sendOnce, sendOpen, shareUrl } from "@/tracking/beacon";
import PageStatus from "@/pages/listing/components/PageStatus";
import LanguageSwitch from "@/pages/listing/components/LanguageSwitch";
import type { PlotSnapshot } from "./plotData";
import { usePlot } from "./usePlot";
import { Compare, YearStrip } from "./Satellite";
import MapDialog from "./MapDialog";
import LocationBar from "./LocationBar";
import { isMapUrl, km, prefetchMap } from "./societyMap";
import { isMaking } from "./make/scene";

const MakeImages = lazy(() => import("./make/MakeImages")); // spec 0036: only in make mode

/** The URL fragment, kept current: `#make` opens the share pictures, "#" goes back. */
function useHash() {
  const [hash, setHash] = useState(() => (typeof window === "undefined" ? "" : window.location.hash));
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

const card = "rounded-xl border border-neutral-100 bg-white";
const STALE_DAYS = 30;
/** Worked out on the phone from the date, so a link shared long ago still says when it is old. */
const isStale = (asOf: string) => Date.now() - new Date(`${asOf}T00:00:00`).getTime() > STALE_DAYS * 86_400_000;
const day = (iso: string, locale: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });

/** The dealer's name and number, pinned on top: the first thing a buyer (or a rival) sees. */
export const DealerBar = ({ business, society, t }: { business: NonNullable<PlotSnapshot["business"]>; society: string; t: Translate }) => {
  const { name, phone, phone_display: shown, logo_url: logo } = business;
  return (
    <header className="sticky top-0 z-10 flex items-center gap-2.5 bg-neutral-900 px-4 py-2.5 text-white">
      {logo ? <img src={logo} alt="" className="h-10 w-10 shrink-0 rounded-full bg-white object-contain" />
        : <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary-500 font-bold text-neutral-900">{name.slice(0, 2).toUpperCase()}</span>}
      <div className="min-w-0">
        <p className="truncate font-bold leading-tight">{name}</p>
        <p className="text-xs text-neutral-200">{t("plot.dealerOf", { society })}</p>
      </div>
      <a href={`tel:${phone}`} aria-label={t("plot.callLabel", { name, phone: shown })} className="ms-auto flex min-h-11 flex-col items-end justify-center">
        <span className="flex items-center gap-1 whitespace-nowrap text-xl font-bold leading-none text-secondary-300"><Phone aria-hidden="true" className="h-4 w-4" />{shown}</span>
        <span className="text-xs text-neutral-200">{t("plot.tapToCall")}</span>
      </a>
    </header>
  );
};

const Possession = ({ plot, t, locale }: { plot: PlotSnapshot; t: Translate; locale: string }) => {
  const p = plot.possession;
  const stale = p ? p.stale || isStale(p.as_of) : false;
  const fresh = p && !stale;
  return (
    // A tap on the card is the buyer reading it (spec 0051 `possession`); the card has nothing else to tap.
    <section className={`${card} px-3 py-2.5`} onClick={() => sendOnce("possession")}>
      <p className="flex items-center gap-2 text-sm font-bold">
        <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${fresh && p.status === "yes" ? "bg-secondary-700" : "bg-neutral-200"}`} />
        {p ? `${t(`plot.possession.${p.status}`)} · ${t("plot.confirmed", { date: day(p.as_of, locale) })}` : t("plot.noArea")}
      </p>
      {p && <p className="mt-0.5 text-xs text-neutral-500">{t("plot.source", { source: p.source })}</p>}
      {stale && <p className="mt-0.5 text-xs font-bold text-primary-700">{t("plot.stale")}</p>}
      <p className="mt-0.5 text-xs text-neutral-500">{t("plot.disclaimer")}</p>
    </section>
  );
};

const Plot = ({ plot, t, locale, dealer }: { plot: PlotSnapshot; t: Translate; locale: string; dealer: boolean }) => {
  const [then, setThen] = useState(0);
  const [mapOpen, setMapOpen] = useState(false);
  // The map gets its own history entry, so Android's back button closes it instead of leaving
  // the page (from WhatsApp, back on the first page closes the browser).
  useEffect(() => {
    const onBack = () => setMapOpen(false);
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, []);
  useEffect(() => prefetchMap(plot.map_url, plot.centroid, () => import("./MapCanvas")), [plot]);
  const openMap = () => (window.history.pushState({ ...window.history.state, map: 1 }, ""), setMapOpen(true));
  const closeMap = useCallback(() => (window.history.state?.map ? window.history.back() : setMapOpen(false)), []);
  const versions = plot.imagery.versions;
  const facts = [plot.size, plot.dim, ...plot.features.map((f) => t(`plot.feature.${f}` as "plot.feature.corner"))].filter(Boolean);
  // Spec 0051: anchors by name first, then the nearest park, mosque and gate (unless an anchor has that name), at most six.
  const anchored = new Set((plot.anchors ?? []).map((a) => a.name.toLowerCase()));
  const places = [
    ...(plot.anchors ?? []).map((a) => ({ key: `a:${a.name}`, name: a.name, m: a.m })),
    ...(["park", "mosque", "gate"] as const).filter((k) => plot.distances_m[k] != null).map((k) => ({ key: k, name: t(`plot.${k}`), m: plot.distances_m[k] ?? 0 }))
      .filter((p) => !anchored.has(p.name.toLowerCase())),
  ].slice(0, 6);
  return (
    <main className="mx-auto max-w-[720px] space-y-3 px-4 pt-4">
      <LocationBar to={plot.centroid} t={t} dealer={dealer} />
      <div className="flex items-start gap-2">
        <div className="min-w-0">
        <h1 className="text-3xl font-bold leading-tight">{t("plot.title", { no: `${plot.block}-${plot.plot_no}` })}</h1>
        <p className="text-sm text-neutral-500">
          {plot.street ? t("plot.place", { street: plot.street, block: plot.block, society: plot.society }) : t("plot.placeNoStreet", { block: plot.block, society: plot.society })}
        </p>
        {plot.number_inferred && <p className="text-xs text-neutral-500">{t("plot.numberInferred")}</p>}
        </div>
        {isMapUrl(plot.map_url) && (
          <button type="button" onClick={openMap} aria-label={t("plot.map.open", { society: plot.society })} data-testid="open-map"
            className="ms-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border-[1.5px] border-neutral-900 bg-white">
            <MapIcon aria-hidden="true" className="h-5 w-5" />
          </button>
        )}
      </div>
      {mapOpen && <MapDialog plot={plot} t={t} dealer={dealer} onClose={closeMap} />}
      <ul className="flex flex-wrap gap-1.5">{facts.map((f) => <li key={f} className={`${card} rounded-full px-3 py-1 text-sm font-bold`}>{f}</li>)}</ul>
      <Possession plot={plot} t={t} locale={locale} />
      <Compare plot={plot} then={then} labels={{ now: t("plot.now"), drag: t("plot.dragLabel") }} />
      <p className="text-xs font-bold text-neutral-900">{t("plot.notFileCheck")}</p>
      <p className="text-xs text-neutral-500">
        {versions[then] && `${t("plot.dragHint", { year: versions[then].date.slice(0, 4) })} `}
        <span className="text-neutral-500">Imagery © {plot.imagery.attribution}</span>
      </p>
      {plot.terrain && (
        <section className={`${card} px-3 py-2.5`}>
          <h2 className="text-sm font-bold">{t("plot.ground.title")}</h2>
          <p className="mt-0.5 text-sm">{plot.terrain.note}</p>
          {plot.terrain.change_m != null && (
            <p className="mt-0.5 text-xs text-neutral-500">{t("plot.ground.change", { m: `${plot.terrain.change_m > 0 ? "+" : ""}${plot.terrain.change_m}` })}</p>
          )}
          <p className="mt-0.5 text-xs text-neutral-500">{t("plot.ground.source")}</p>
        </section>
      )}
      {versions.length > 1 && (
        <section className="pt-3"><h2 className="mb-2 text-lg font-bold">{t("plot.years")}</h2><YearStrip plot={plot} then={then} onPick={setThen} /></section>
      )}
      {plot.directions?.exact && <p className="flex items-center gap-1.5 pt-2 text-xs text-neutral-500">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-secondary-700" />{t("plot.exact")}
      </p>}
      {places.length > 0 && (
        <section className="pt-3">
          <h2 className="mb-2 text-lg font-bold">{t("plot.nearby")}</h2>
          <dl className={`${card} divide-y divide-neutral-100 text-sm`}>
            {places.map((p) => <div key={p.key} className="flex justify-between px-3 py-2.5"><dt>{p.name}</dt><dd className="font-bold">{km(p.m)}</dd></div>)}
          </dl>
        </section>
      )}
      <section className={`${card} p-3`}>
        <p className="text-sm font-bold">{t("plot.coverage", { society: plot.society })}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5 text-xs">
          <li className="rounded-full bg-secondary-100 px-2.5 py-1 font-bold text-neutral-900">● {plot.society} · {t("plot.live")}</li>
          {t("plot.soonList").split(", ").map((s) => <li key={s} className="rounded-full border border-dashed border-neutral-150 px-2.5 py-1 text-neutral-500">{s} · {t("plot.soon")}</li>)}
        </ul>
      </section>
    </main>
  );
};

/** Spec 0051: the buyer reshares this page with a child code under theirs (sent once shared).
 * A page that came without a code shares the plain link and sends no `share`. */
function sharePage(title: string) {
  const c = childCode(), url = shareUrl(window.location.href, c);
  const shared = () => c && send("share", { c });
  if (!navigator.share) return (shared(), void window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank", "noopener"));
  navigator.share({ title, url }).then(shared, () => {});
}

/** Dealer plot link, /p/:code/:handle (spec 0021). Static snapshot, no login, no API. */
const PlotPage = () => {
  const { code = "", handle = "" } = useParams();
  const { lang, t, setLang, dir, locale } = useLang();
  const { state, retry } = usePlot(code, handle);
  const plot = state.kind === "ready" ? state.plot : null;
  const making = isMaking(useHash());

  useEffect(() => (plot ? sendOpen({ p: plot.code, d: handle }) : undefined), [plot, handle]);
  useEffect(() => {
    if (!plot) return;
    document.title = plot.business ? `${t("plot.title", { no: plot.code })} · ${plot.business.name}` : t("plot.title", { no: plot.code });
  }, [plot, t]);

  return (
    <div lang={lang} dir={dir} className="min-h-screen bg-neutral-50 pb-28 text-neutral-900">
      {state.kind === "loading" && <div className="p-4"><PageStatus busy title={t("plot.loading")} /></div>}
      {(state.kind === "not_found" || state.kind === "error") && (
        <div className="p-4">{state.kind === "error" ? (
            <PageStatus title={t("plot.error.title")} body={t(navigator.onLine === false ? "listing.offline.body" : "plot.error.body")} retryLabel={t("listing.retry")} onRetry={retry} />
          ) : (
            <PageStatus title={t("plot.notFound.title")} body={t("plot.notFound.body")} />
          )}</div>
      )}
      {plot && (
        <>
          {plot.business ? <DealerBar business={plot.business} society={plot.society} t={t} /> : plot.paused && (
            <p role="status" className="bg-neutral-200 px-4 py-3 text-sm font-bold text-neutral-900">{t("plot.paused")}</p>
          )}
          {making ? (
            <Suspense fallback={<p role="status" className="p-4 text-sm">{t("plot.make.loading")}</p>}>
              <MakeImages plot={plot} t={t} locale={locale} />
            </Suspense>
          ) : <Plot plot={plot} t={t} locale={locale} dealer={handle !== ""} />}
          <footer className="mx-4 mt-5 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
            <button type="button" onClick={() => sharePage(t("plot.title", { no: `${plot.block}-${plot.plot_no}` }))} data-testid="share-page"
              className="mb-3 flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-neutral-900 bg-white text-sm font-bold text-neutral-900">
              <Share2 aria-hidden="true" className="h-4 w-4" />{t("plot.share")}
            </button>
            {plot.business && plot.my_plots && (
              <a href={`/d/${handle}/`} className="mb-3 flex min-h-12 items-center justify-center rounded-xl border-[1.5px] border-neutral-900 bg-white text-sm font-bold text-neutral-900">{t("plot.allMine")}</a>
            )}
            {plot.mark === "paid" ? <p>{t("plot.mapBy")}</p> : (<>
              <p>{t("plot.madeWith")}</p>
              <a href={DEALER_SIGNUP_URL} className="inline-flex min-h-11 items-center font-bold text-neutral-900 underline">{t("plot.getYours")}</a>
            </>)}
            <LanguageSwitch lang={lang} label={t("lang.switchTo")} ariaLabel={t("lang.switchLabel")} onChange={setLang} />
          </footer>
          {(plot.business || plot.directions) && <div className="fixed inset-x-0 bottom-0 bg-neutral-50 px-4 shadow-[0_-1px_8px_rgb(0_0_0/0.08)] pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="mx-auto flex max-w-[720px] gap-2">
              {plot.business && <a href={plot.tap_href ?? plot.business.whatsapp_url} target="_blank" rel="noopener noreferrer" data-testid="whatsapp-button"
                onClick={() => send("wa")}
                className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-secondary-500 px-3 font-bold text-neutral-900">
                <MessageCircle aria-hidden="true" className="h-5 w-5 shrink-0" /><span className="truncate">{t("plot.whatsapp", { name: plot.business.name })}</span>
              </a>}
              {plot.directions && <a href={plot.directions.url} target="_blank" rel="noopener noreferrer" data-testid="directions-button"
                onClick={() => send("dir")}
                className={`flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-neutral-900 bg-white px-3 text-sm font-bold${plot.business ? "" : " flex-1"}`}>
                <Navigation aria-hidden="true" className="h-4 w-4" />{t("plot.directions")}
              </a>}
            </div>
          </div>}
        </>
      )}
    </div>
  );
};

export default PlotPage;
