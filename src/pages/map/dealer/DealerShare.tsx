/** Spec 0053: "Share this map" under the dealer map, when no sheet is open. */
import type { Translate } from "@/i18n/i18n";
import { sheetRow } from "../societyIndex";
import { ShareIcon } from "./icons";
import { withBeacon } from "./lazyBeacon";

export default function DealerShare({ t }: { t: Translate }) {
  return (
    <button type="button" onClick={() => withBeacon((b) => b.sharePage(document.title))} data-testid="dealer-share" className={`${sheetRow} w-full gap-1.5`}>
      <ShareIcon />{t("dmap.shareMap")}
    </button>
  );
}
