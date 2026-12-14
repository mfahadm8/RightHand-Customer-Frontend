/** Spec 0053: "Share this map" under the dealer map, when no sheet is open. */
import { Share2 } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import { sheetRow } from "../societyIndex";
import { withBeacon } from "./lazyBeacon";

export default function DealerShare({ t }: { t: Translate }) {
  return (
    <button type="button" onClick={() => withBeacon((b) => b.sharePage(document.title))} data-testid="dealer-share" className={`${sheetRow} w-full gap-1.5`}>
      <Share2 aria-hidden="true" className="h-4 w-4" />{t("dmap.shareMap")}
    </button>
  );
}
