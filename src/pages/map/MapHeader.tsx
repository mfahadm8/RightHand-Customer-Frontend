/** Spec 0053: the map pages' header: the title, a way back to all societies, and Dealer sign in.
 * On a society's map the title switches society (Fahad 2026-12-15). */
import { lazy, Suspense, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Translate } from "@/i18n/i18n";
import { DEALER_SIGNIN_URL } from "@/config/site";
import { ChevronDownIcon, ChevronLeftIcon } from "./mapIcons";
import type { Society } from "./societies";

/** The switcher's list and search load on the title's first tap, not with a society's map (150 KB budget). */
const SocietyFinder = lazy(() => import("./SocietyFinder"));

export default function MapHeader({ title, t, back = false }: { title: string; t: Translate; back?: boolean }) {
  const go = useNavigate();
  const [list, setList] = useState<Society[] | null>(null);
  const [open, setOpen] = useState(false);
  const toggle = () => {
    if (!list) import("./societies").then((m) => m.fetchSocieties()).then(setList, () => setList([]));
    setOpen(!open);
  };
  return (
    <header className="relative flex min-h-12 items-center gap-1 px-2 text-white">
      {back && (
        <Link to="/" aria-label={t("map.allSocieties")} data-testid="map-all" className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
          <ChevronLeftIcon className="h-5 w-5" />
        </Link>
      )}
      {back ? (
        <h1 className="min-w-0 flex-1">
          <button type="button" onClick={toggle} aria-expanded={open} data-testid="society-switch" className="flex min-h-11 max-w-full items-center gap-1 font-bold">
            <span className="truncate">{title}</span>
            <ChevronDownIcon className={`h-4 w-4 shrink-0 ${open ? "rotate-180" : ""}`} />
          </button>
        </h1>
      ) : <h1 className="min-w-0 flex-1 truncate ps-2 font-bold">{title}</h1>}
      <a href={DEALER_SIGNIN_URL} data-testid="dealer-signin" className="flex min-h-11 shrink-0 items-center px-2 text-sm font-semibold text-neutral-300 underline-offset-2 hover:underline">
        {t("map.signIn")}
      </a>
      {open && list && (
        <div className="absolute inset-x-2 top-full z-[600] flex flex-col gap-1.5 pt-2 text-neutral-900 sm:max-w-md">
          <Suspense fallback={null}><SocietyFinder list={list} t={t} all onOpen={(id) => (setOpen(false), go(`/${id}`))} /></Suspense>
        </div>
      )}
    </header>
  );
}
