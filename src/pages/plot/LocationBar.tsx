/** Spec 0051 (Fahad, 2026-12-12): "See how far this plot is from you". The phone's location prompt
 * shows only after the buyer taps; the point is rounded to about 1 km before it leaves the phone,
 * and only on a dealer's link (`dealer`): elsewhere the distance is worked out and nothing is sent. */
import { useState } from "react";
import { LocateFixed, MapPin, X } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import { PRIVACY_URL } from "@/config/site";
import { roundLL, sendOnce } from "@/tracking/beacon";
import { km, metresBetween } from "./societyMap";

const OFF = "rh-loc-off";
const isOff = () => {
  try {
    return sessionStorage.getItem(OFF) === "1";
  } catch {
    return false;
  }
};
/** Where the buyer is, once found: kept for this page load only, so another plot needs no new prompt. */
let here: [number, number] | null = null;

export default function LocationBar({ to, t, dealer }: { to: [number, number]; t: Translate; dealer: boolean }) {
  const [hidden, setHidden] = useState(isOff);
  const [busy, setBusy] = useState(false);
  const [at, setAt] = useState(here);
  if (hidden || typeof navigator === "undefined" || !navigator.geolocation) return null;
  const hide = () => {
    try {
      sessionStorage.setItem(OFF, "1");
    } catch { /* private mode: hidden for this page only */ }
    setHidden(true);
  };
  const ask = () => {
    setBusy(true);
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      here = [coords.latitude, coords.longitude];
      if (dealer) sendOnce("loc", { ll: roundLL(here) });
      setAt(here);
    }, hide, { timeout: 20_000, maximumAge: 600_000 });
  };
  return (
    <div data-testid="location-bar" className="rounded-xl bg-secondary-100 ps-3 text-sm text-neutral-900">
      <div className="flex items-center gap-1 font-bold">
      {at ? (
        <p role="status" className="flex min-h-11 flex-1 items-center gap-1.5"><MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />{t("loc.far", { km: km(metresBetween(at, to)) })}</p>
      ) : (
        <button type="button" onClick={ask} disabled={busy} className="flex min-h-11 flex-1 items-center gap-1.5 text-start underline">
          <LocateFixed aria-hidden="true" className="h-4 w-4 shrink-0" />{t(busy ? "loc.finding" : "loc.ask")}
        </button>
      )}
      <button type="button" onClick={hide} aria-label={t("loc.hide")} className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
      </div>
      <p data-testid="location-notice" className="pe-3 pb-2.5 text-xs text-neutral-700">
        {dealer ? (<>
          {t("loc.shared")}{" "}
          <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="relative font-bold underline after:absolute after:-inset-x-2 after:-inset-y-3 after:content-['']">{t("loc.privacy")}</a>
        </>) : t("loc.private")}
      </p>
    </div>
  );
}
