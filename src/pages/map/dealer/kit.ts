/** Spec 0053: everything a Gold dealer's map draws, in one chunk that loads only once the stock
 * file says `map: true`, so the plain `/map/<society>` page never ships it (the stamps and pins
 * too). The listings sheet and Save picture load on their own tap. The dealer bar loads beside it
 * (`useDealerMap`), so the public pins (spec 0054) can use this chunk without the bar. */
import { lazy } from "react";

export { default as DealerActions } from "./DealerActions";
export { layout, placeName, priceText } from "./dealerMap";
export { addDealerMarks } from "./dealerMarks";
export { default as DealerShare } from "./DealerShare";
export { sendDealerOpen, withBeacon } from "./lazyBeacon";
/** The stamp, pin and "+N more" listings: only once one is tapped. */
export const DealerSheet = lazy(() => import("./DealerSheet"));
/** Save picture: only on its tap. Loaded from here, so it shares this chunk's layout code. */
export const DealerPicture = lazy(() => import("./DealerPicture"));
