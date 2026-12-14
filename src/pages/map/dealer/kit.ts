/** Spec 0053: everything a Gold dealer's map draws, in one chunk that loads only once the stock
 * file says `map: true`, so the plain `/map/<society>` page never ships it (the stamps and pins
 * too). The listings sheet and Save picture load on their own tap. */
import { lazy } from "react";

export { default as DealerBar } from "@/pages/plot/DealerBar";
export { default as DealerActions } from "./DealerActions";
export { layout, placeName, priceText } from "./dealerMap";
export { addDealerMarks } from "./dealerMarks";
export { default as DealerShare } from "./DealerShare";
export { withBeacon } from "./lazyBeacon";
/** The stamp, pin and "+N more" listings: only once one is tapped. */
export const DealerSheet = lazy(() => import("./DealerSheet"));
