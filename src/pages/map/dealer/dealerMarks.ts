/** Spec 0053: the dealer's stamps (one per block) and gold pins on the Leaflet map. In the dealer's
 * chunk (`kit.ts`), so the plain map never ships them. Leaflet is handed in by the map canvas, so this
 * chunk does not split Leaflet out of the canvas chunk. */
import type Leaflet from "leaflet";
import { overlaps } from "@/pages/plot/societyMap";
import type { DealerMarks, MarkKit } from "./dealerMap";

const clean = (s: string) => s.replace(/[<>&"]/g, "");
/** Lucide's message-circle (ISC), as a string for Leaflet's HTML icons. */
const WA = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
/** Screen room a full stamp and a full pin take, centred on the block and above the plot. */
const STAMP = [-95, -30, 95, 30], PIN = [-80, -48, 80, -6];

type L = MarkKit;

const stampIcon = (L: L, name: string, phone: string, more: number) => L.divIcon({
  className: "", iconSize: [0, 0],
  html: `<span class="dealer-stamp"><span class="dealer-stamp-wa">${WA}</span><span class="dealer-stamp-text" data-clarity-mask="true"><b>${clean(name)}</b><span>${clean(phone)}</span></span>${more ? `<span class="dealer-stamp-more">+${more}</span>` : ""}</span>`,
});
const pinIcon = (L: L, text: string) => L.divIcon({ className: "", iconSize: [0, 0], html: `<span class="dealer-pin">${clean(text)}</span>` });

/** A tappable, keyboard-usable marker with a spoken name. */
function marker(L: L, ll: [number, number], icon: Leaflet.DivIcon, label: string, z: number, onTap: () => void) {
  const m = L.marker(ll, { icon, keyboard: true, zIndexOffset: z, title: label }).on("click", onTap);
  m.on("add", () => {
    const el = m.getElement();
    el?.setAttribute("role", "button");
    el?.setAttribute("aria-label", label);
  });
  return m;
}

export function addDealerMarks(L: L, map: Leaflet.Map, d: Omit<DealerMarks, "draw">) {
  const pins = d.pins.map((p) => marker(L, p.ll, pinIcon(L, p.text), p.text, 1000, () => d.onPin(p.key)));
  const stamps = d.stamps.map((s) => marker(L, s.ll, stampIcon(L, s.name, s.phone, s.more), s.label, 500, () => d.onStamp(s.key)));
  const group = L.layerGroup([...stamps, ...pins]).addTo(map);
  /** Where marks would cover each other, the later ones shrink (pin to a dot, stamp to its WhatsApp
   * disc and +N); both stay tappable and keep their spoken name. Pins first: each is a listing. */
  const place = () => {
    const taken: number[][] = [];
    for (const [list, room] of [[pins, PIN], [stamps, STAMP]] as const) for (const m of list) {
      const p = map.latLngToContainerPoint(m.getLatLng()), box = [p.x + room[0], p.y + room[1], p.x + room[2], p.y + room[3]];
      const fits = !taken.some((t) => overlaps(t, box));
      if (fits) taken.push(box);
      m.getElement()?.classList.toggle("is-compact", !fits);
    }
  };
  map.on("zoomend", place);
  place();
  group.on("remove", () => map.off("zoomend", place));
  return group;
}

