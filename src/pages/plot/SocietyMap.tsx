import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./societyMap.css";
import { Navigation, X } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import type { PlotSnapshot } from "./plotData";
import { directionsTo, fetchSocietyMap, middle, type MapPlot } from "./societyMap";

const LIVE = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const LABEL_ZOOM = 19;
const MAX_LABELS = 300;
const label = (p: MapPlot) => `${p.b}-${p.n}`;
const pin = (text: string) =>
  L.divIcon({ className: "", iconSize: [0, 0], html: `<span class="society-pin">${text.replace(/[<>&"]/g, "")}</span>` });

interface Props {
  plot: PlotSnapshot;
  t: Translate;
  onClose: () => void;
}

/** Spec 0024: the whole society on today's imagery. Tap any plot: a pin with its number and a
 * Google Maps directions button. Plot numbers show on every plot once zoomed in. */
export default function SocietyMap({ plot, t, onClose }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [plots, setPlots] = useState<MapPlot[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [picked, setPicked] = useState<MapPlot | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetchSocietyMap(plot.map_url ?? "", ctrl.signal).then(setPlots, () => !ctrl.signal.aborted && setFailed(true));
    return () => ctrl.abort();
  }, [plot.map_url]);

  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);

  useEffect(() => {
    if (!plots || !box.current) return;
    const map = L.map(box.current, { preferCanvas: true, zoomControl: false, maxZoom: 21 }).setView(plot.centroid, 18);
    map.attributionControl.setPrefix(false);
    L.tileLayer(LIVE, { maxNativeZoom: 19, maxZoom: 21, attribution: `Imagery © ${plot.imagery.attribution}` }).addTo(map);
    const marker = L.marker(plot.centroid, { icon: pin(`${plot.block}-${plot.plot_no}`), keyboard: false }).addTo(map);
    for (const p of plots) {
      const own = p.c === plot.code;
      L.polygon(p.o.map(([lng, lat]) => [lat, lng] as [number, number]), {
        color: own ? "#dc425f" : "#ffffff", weight: own ? 3 : 1, fillColor: "#dc425f", fillOpacity: own ? 0.25 : 0.05,
      })
        .on("click", () => {
          marker.setLatLng(own ? plot.centroid : middle(p.o)).setIcon(pin(label(p)));
          setPicked(own ? null : p);
        })
        .addTo(map);
    }
    const labels = L.layerGroup().addTo(map);
    const relabel = () => {
      labels.clearLayers();
      if (map.getZoom() < LABEL_ZOOM) return;
      const view = map.getBounds();
      plots.map((p) => [p, middle(p.o)] as const).filter(([, m]) => view.contains(m)).slice(0, MAX_LABELS).forEach(([p, m]) =>
        L.marker(m, { interactive: false, keyboard: false, icon: L.divIcon({ className: "society-label", iconSize: [0, 0], html: p.n.replace(/[<>&"]/g, "") }) }).addTo(labels));
    };
    map.on("moveend", relabel);
    relabel();
    return () => void map.remove();
  }, [plots, plot]);

  const name = picked ? label(picked) : `${plot.block}-${plot.plot_no}`;
  const go = picked ? directionsTo(middle(picked.o)) : plot.directions?.url;
  return (
    <div role="dialog" aria-modal="true" aria-label={t("plot.map.title", { society: plot.society })} className="fixed inset-0 z-30 flex flex-col bg-neutral-900">
      <div className="flex items-center gap-2 px-4 py-2 text-white">
        <h2 className="truncate font-bold">{t("plot.map.title", { society: plot.society })}</h2>
        <button type="button" onClick={onClose} aria-label={t("plot.map.close")} className="ms-auto grid h-11 w-11 place-items-center rounded-full">
          <X aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>
      <div ref={box} dir="ltr" className="relative flex-1 bg-neutral-700" data-testid="society-map">
        {!plots && <p role="status" className="absolute inset-x-0 top-1/3 text-center text-sm text-white">{t(failed ? "plot.map.failed" : "plot.map.loading")}</p>}
      </div>
      <div className="flex items-center gap-2 bg-white px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="min-w-0">
          <p className="font-bold">{t("plot.title", { no: name })}</p>
          <p className="text-xs text-neutral-500">{t(picked ? "plot.map.other" : "plot.map.this")}</p>
        </div>
        {go && (
          <a href={go} target="_blank" rel="noopener noreferrer" data-testid="map-directions"
            className="ms-auto flex min-h-12 items-center gap-1.5 rounded-xl border-[1.5px] border-neutral-900 px-3 text-sm font-bold">
            <Navigation aria-hidden="true" className="h-4 w-4" />{t("plot.directions")}
          </a>
        )}
      </div>
    </div>
  );
}
