/** Spec 0053: every society on one satellite map, its edge and a named pin; a live one opens its map. */
import { useEffect, useRef } from "react";
import * as L from "leaflet";
import { addLiveLayer } from "@/pages/plot/liveImagery";
import "leaflet/dist/leaflet.css";
import "@/pages/plot/societyMap.css";
import { BLOCK_COLOUR } from "@/pages/plot/societyMap";
import type { Society } from "./societies";

const clean = (s: string) => s.replace(/[<>&"]/g, "");

interface Props { societies: Society[]; soon: string; onOpen: (id: string) => void }

export default function SocietiesCanvas({ societies, soon, onOpen }: Props) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!box.current) return;
    const map = L.map(box.current, { zoomControl: false, attributionControl: true });
    L.control.zoom({ position: "bottomright" }).addTo(map); // the search box sits top left
    const all: L.LatLngExpression[] = [];
    for (const s of societies) {
      const ring = s.outline.map(([lng, lat]) => [lat, lng] as [number, number]);
      const at = s.centre ?? (ring.length ? L.polygon(ring).getBounds().getCenter() : null);
      if (!at) continue;
      const colour = s.live ? BLOCK_COLOUR : "#a3a3a3";
      const open = () => s.live && onOpen(s.id);
      if (ring.length >= 3) L.polygon(ring, { color: colour, weight: 3, fillOpacity: 0.08 }).on("click", open).addTo(map);
      const text = s.live ? clean(s.name) : `${clean(s.name)}<small>${clean(soon)}</small>`;
      L.marker(at, { icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<span class="society-pin${s.live ? "" : " is-soon"}">${text}</span>` }) })
        .on("click", open).addTo(map);
      all.push(...(ring.length ? ring : [at]));
    }
    if (all.length) map.fitBounds(L.latLngBounds(all), { padding: [24, 24], maxZoom: 15 });
    else map.setView([33.68, 73.05], 10);
    const ctrl = new AbortController();
    const { lat, lng } = map.getCenter();
    addLiveLayer(L, map, [lat, lng], { maxNativeZoom: 17, maxZoom: 19 }, ctrl.signal);
    return () => (ctrl.abort(), void map.remove());
  }, [societies, soon, onOpen]);
  return <div ref={box} className="absolute inset-0" data-testid="societies-map" />;
}
