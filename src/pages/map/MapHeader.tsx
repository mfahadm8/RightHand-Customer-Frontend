/** Spec 0053: the map pages' header: the title, a way back to all societies, and Dealer sign in.
 * On a society's map the title switches society (Fahad 2026-12-15). Spec 0063: a signed-in dealer sees a menu instead; spec 0064: Sign in is one-tap Google, back to this page. */
import { lazy, Suspense, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Translate } from "@/i18n/i18n";
import { profileUrl, sharedUrl, signInUrl, signOutUrl, upgradeUrl } from "@/config/site";
import { signedIn as isSignedIn } from "./login";
import { ChevronDownIcon, ChevronLeftIcon, MenuIcon, PlusIcon } from "./mapIcons";
import type { Society } from "./societies";

/** The switcher's list and search load on the title's first tap, not with a society's map (150 KB budget). */
const SocietyFinder = lazy(() => import("./SocietyFinder"));

export default function MapHeader({ title, t, back = false }: { title: string; t: Translate; back?: boolean }) {
  const go = useNavigate();
  const [list, setList] = useState<Society[] | null>(null);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const signedIn = isSignedIn();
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
      {/* Specs 0063, 0064: signed in, a menu here; everything else on the map stays the same. */}
      {signedIn ? (
        <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={t("map.menu")} data-testid="dealer-menu"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
          <MenuIcon className="h-5 w-5" />
        </button>
      ) : (
        <a href={signInUrl()} onClick={(e) => { e.currentTarget.href = signInUrl(); }} data-testid="dealer-signin"
          className="flex min-h-11 shrink-0 items-center px-2 text-sm font-semibold text-neutral-300 underline-offset-2 hover:underline">
          {t("map.signIn")}
        </a>
      )}
      {menu && (
        <nav data-testid="dealer-menu-list" className="absolute end-2 top-full z-[600] mt-1 flex w-52 flex-col rounded-xl bg-white py-1 text-sm font-semibold text-neutral-900 shadow-lg">
          <a href={profileUrl()} className="flex min-h-11 items-center px-4">{t("map.menuProfile")}</a>
          <a href={sharedUrl()} className="flex min-h-11 items-center px-4">{t("map.menuShared")}</a>
          <a href={upgradeUrl()} className="flex min-h-11 items-center gap-1.5 px-4"><PlusIcon className="h-4 w-4" />{t("map.menuUpgrade")}</a>
          <a href={signOutUrl()} onClick={(e) => { e.currentTarget.href = signOutUrl(); }} data-testid="dealer-signout" className="flex min-h-11 items-center px-4">{t("map.menuSignOut")}</a>
        </nav>
      )}
      {open && list && (
        <div className="absolute inset-x-2 top-full z-[600] flex flex-col gap-1.5 pt-2 text-neutral-900 sm:max-w-md">
          <Suspense fallback={null}><SocietyFinder list={list} t={t} all onOpen={(id) => (setOpen(false), go(`/${id}`))} /></Suspense>
        </div>
      )}
    </header>
  );
}
