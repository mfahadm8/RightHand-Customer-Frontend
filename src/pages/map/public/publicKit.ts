/** Spec 0054: what the public pins need, loaded only once `listings.json` exists. The pin drawing
 * and label come from the 0053 dealer files, not its kit (the dealer bar's buttons); the events
 * module and the sheet load on a tap. */
import { lazy } from "react";
import { withStrings } from "@/i18n/i18n";
import type { Translate } from "@/i18n/i18n";
import type { MapIndex } from "@/pages/plot/societyMap";
import { priceText, type DealerMarks } from "../dealer/dealerMap";
import { addDealerMarks } from "../dealer/dealerMarks";
import { findPlot } from "../societyIndex";
import { offersByPlot } from "./publicPins";
import type { PublicPin } from "./usePublicMap";

export const PublicSheet = lazy(withStrings(() => import("./PublicSheet")));

/** The file's live cards, one pin per plot the plan's search files know. */
export async function pinsOf(file: unknown, index: MapIndex): Promise<PublicPin[]> {
  const offers = offersByPlot(file);
  const found = await Promise.all([...offers.keys()].map((plot) => findPlot(index, plot).catch(() => null)));
  return found.flatMap((h) => (h ? [{ plot: h.c, b: h.b, n: h.n, ll: h.ll, offers: offers.get(h.c) ?? [] }] : []));
}

/** Gold pins labelled as on a dealer map; a tap sends `plot` with each listing dealer's `d`. */
export function publicMarks(pins: PublicPin[], t: Translate, locale: string, open: (plot: string) => void): DealerMarks {
  const m: Omit<DealerMarks, "draw"> = {
    stamps: [], onStamp: () => {},
    pins: pins.map((p) => ({ key: p.plot, ll: p.ll, text: priceText(p.offers[0].card, t, locale) })),
    onPin: (plot) => {
      const offers = pins.find((p) => p.plot === plot)?.offers ?? [];
      void import("@/tracking/beaconCore").then((b) => offers.forEach((o) => b.send("plot", { d: o.handle, p2: plot })), () => {});
      open(plot);
    },
  };
  return { ...m, draw: (L, map) => addDealerMarks(L, map, m) };
}
