import { lazy, Suspense, useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LocateFixed, Navigation, X } from "lucide-react";
import ErrorBoundary from "@/components/shared/ErrorBoundary";
import type { Translate } from "@/i18n/i18n";
import type { PlotSnapshot } from "./plotData";
import type { Picked } from "./MapCanvas";
import { send } from "@/tracking/beacon";
import LocationBar from "./LocationBar";

/** Leaflet and the map files load only when the buyer opens the map (spec 0025). */
const MapCanvas = lazy(() => import("./MapCanvas"));

interface Props {
  plot: PlotSnapshot;
  t: Translate;
  /** The page came from a dealer's link (`d`): only then may the location point be sent. */
  dealer: boolean;
  /** Left out on the whole-society page (spec 0050): nothing to close back to. */
  onClose?: () => void;
}

/** The full-screen map dialog: shows at once (header, loading, close), traps focus, locks the
 * page behind it, and gives focus back to the map icon when it closes. */
export default function MapDialog({ plot, t, dealer, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [picked, setPicked] = useState<Picked | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [home, setHome] = useState(0);
  const fail = useCallback(() => setFailed(true), []);
  const pick = useCallback((p: Picked | null) => (p?.code && send("plot", { p2: p.code }), setPicked(p)), []);

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      back?.focus();
    };
  }, []);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") return onClose?.();
    if (e.key !== "Tab" || !dialog.current) return;
    const stops = [...dialog.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
    const [first, last] = [stops[0], stops.at(-1)];
    const wrap = e.shiftKey ? document.activeElement === first && last : document.activeElement === last && first;
    if (wrap) {
      e.preventDefault();
      wrap.focus();
    }
  };
  const retry = () => (setFailed(false), setPicked(null), setAttempt((n) => n + 1));
  const title = t("plot.map.title", { society: plot.society });
  const failure = (
    <div role="alert" className="absolute inset-x-4 top-1/3 flex flex-col items-center gap-3 text-center text-sm text-white">
      <p>{t("plot.map.failed")}</p>
      <button type="button" onClick={retry} className="min-h-11 rounded-xl bg-white px-4 font-bold text-neutral-900">{t("listing.retry")}</button>
    </div>
  );
  const loading = <p role="status" className="absolute inset-x-0 top-1/3 text-center text-sm text-white">{t("plot.map.loading")}</p>;

  return (
    <div ref={dialog} role="dialog" aria-modal="true" aria-label={title} onKeyDown={onKey} className="fixed inset-0 z-30 flex flex-col bg-neutral-900">
      <div className="flex items-center gap-2 px-4 py-2 text-white">
        <h2 className="truncate font-bold">{title}</h2>
        {onClose && (
          <button ref={closeButton} type="button" onClick={onClose} aria-label={t("plot.map.close")} className="ms-auto grid h-11 w-11 place-items-center rounded-full">
            <X aria-hidden="true" className="h-6 w-6" />
          </button>
        )}
      </div>
      <div className="relative flex-1 bg-neutral-700">
        {failed ? failure : (
          <ErrorBoundary key={attempt} fallback={failure}>
            <Suspense fallback={loading}>
              <MapCanvas plot={plot} onPick={pick} onFail={fail} home={home} />
            </Suspense>
          </ErrorBoundary>
        )}
        {picked && plot.code && (
          <button type="button" onClick={() => setHome((n) => n + 1)} className="absolute end-3 top-3 z-[500] flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-3 text-sm font-bold text-neutral-900 shadow">
            <LocateFixed aria-hidden="true" className="h-4 w-4" />{t("plot.map.home")}
          </button>
        )}
      </div>
      {picked?.ll && <div className="bg-white px-4 pt-2"><LocationBar to={picked.ll} t={t} dealer={dealer} /></div>}
      <div className="flex items-center gap-2 bg-white px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="min-w-0">
          {(picked || plot.code) && <p className="font-bold">{t("plot.title", { no: picked?.name ?? `${plot.block}-${plot.plot_no}` })}</p>}
          <p className="text-xs text-neutral-500">{t(picked ? "plot.map.other" : plot.code ? "plot.map.this" : "map.tap")}</p>
        </div>
        {(picked?.go ?? plot.directions?.url) && (
          <a href={picked?.go ?? plot.directions?.url} target="_blank" rel="noopener noreferrer" data-testid="map-directions" onClick={() => send("dir")}
            className="ms-auto flex min-h-12 shrink-0 items-center gap-1.5 rounded-xl border-[1.5px] border-neutral-900 px-3 text-sm font-bold">
            <Navigation aria-hidden="true" className="h-4 w-4" />{t("plot.directions")}
          </a>
        )}
      </div>
    </div>
  );
}
