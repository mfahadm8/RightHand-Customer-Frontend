/** Spec 0053: everything a Gold dealer's map draws, in one chunk that loads only once the stock
 * file says `map: true`, so the plain `/<society>` page never ships it (the stamps and pins
 * too). The listings sheet and Save picture load on their own tap. The dealer bar loads beside it
 * (`useDealerMap`). The public pins (spec 0054) take the marks from their own files, not this chunk. */
import { lazy } from "react";
import { withStrings } from "@/i18n/i18n";

export { default as DealerActions } from "./DealerActions";
export { layout, placeName, priceText } from "./dealerMap";
export { addDealerMarks } from "./dealerMarks";
export { default as DealerShare } from "./DealerShare";
export { sendDealerOpen, withBeacon } from "./lazyBeacon";
/** The stamp, pin and "+N more" listings: only once one is tapped. */
export const DealerSheet = lazy(withStrings(() => import("./DealerSheet")));
/** Save picture: only on its tap. Loaded from here, so it shares this chunk's layout code. */
export const DealerPicture = lazy(withStrings(() => import("./DealerPicture")));
