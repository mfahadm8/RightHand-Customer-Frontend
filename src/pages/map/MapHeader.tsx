/** Spec 0053: the map pages' header: the title, a way back to all societies, and Dealer sign in. */
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import { DEALER_SIGNIN_URL } from "@/config/site";

export default function MapHeader({ title, t, back = false }: { title: string; t: Translate; back?: boolean }) {
  return (
    <header className="flex min-h-12 items-center gap-1 px-2 text-white">
      {back && (
        <Link to="/map" aria-label={t("map.allSocieties")} data-testid="map-all" className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </Link>
      )}
      <h1 className={`min-w-0 flex-1 truncate font-bold ${back ? "" : "ps-2"}`}>{title}</h1>
      <a href={DEALER_SIGNIN_URL} data-testid="dealer-signin" className="flex min-h-11 shrink-0 items-center px-2 text-sm font-semibold text-neutral-300 underline-offset-2 hover:underline">
        {t("map.signIn")}
      </a>
    </header>
  );
}
