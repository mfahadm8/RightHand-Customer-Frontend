/** Spec 0053: `/map` with no society: every society on one map, a search by society name, and
 * Dealer sign in. A society link (`/map/<society>`) or a plot link opens that society directly. */
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import ErrorBoundary from "@/components/shared/ErrorBoundary";
import { useLang } from "@/i18n/useLang";
import PageStatus from "@/pages/listing/components/PageStatus";
import MapHeader from "./MapHeader";
import { fetchSocieties, findSocieties, type Society } from "./societies";

const SocietiesCanvas = lazy(() => import("./SocietiesCanvas"));

const AllSocietiesPage = () => {
  const { lang, t, dir } = useLang();
  const go = useNavigate();
  const [list, setList] = useState<Society[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => {
    document.title = t("map.allTitle");
    fetchSocieties().then(setList, () => setFailed(true));
  }, [t]);
  const open = useCallback((id: string) => go(`/map/${id}`), [go]);
  const hits = useMemo(() => (list && query.trim() ? findSocieties(list, query) : []), [list, query]);

  if (failed) return <div className="p-4"><PageStatus title={t("plot.map.failed")} /></div>;
  if (!list) return <div className="p-4"><PageStatus busy title={t("plot.map.loading")} /></div>;
  return (
    <div lang={lang} dir={dir} className="fixed inset-0 flex flex-col bg-neutral-900">
      <MapHeader title={t("map.allTitle")} t={t} />
      <div className="relative flex-1 bg-neutral-700">
        <ErrorBoundary fallback={<p role="alert" className="p-4 text-white">{t("plot.map.failed")}</p>}>
          <Suspense fallback={<p role="status" className="absolute inset-x-0 top-1/3 text-center text-sm text-white">{t("plot.map.loading")}</p>}>
            <SocietiesCanvas societies={list} soon={t("map.soon")} onOpen={open} />
          </Suspense>
        </ErrorBoundary>
        <div className="absolute inset-x-2 top-2 z-[500] flex flex-col gap-1.5 sm:max-w-md">
          <label className="flex h-12 items-center gap-2 rounded-xl bg-white px-3 shadow">
            <Search aria-hidden="true" className="h-5 w-5 text-neutral-500" />
            <span className="sr-only">{t("map.findSociety")}</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} inputMode="search" placeholder={t("map.findSociety")}
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none" data-testid="society-search" />
          </label>
          {query.trim() && (
            <ul className="max-h-64 overflow-y-auto rounded-xl bg-white shadow" data-testid="society-hits">
              {hits.length === 0 && <li className="px-3 py-3 text-sm text-neutral-500">{t("map.noSociety")}</li>}
              {hits.map((s) => (
                <li key={s.id}>
                  <button type="button" disabled={!s.live} onClick={() => open(s.id)}
                    className="flex min-h-11 w-full items-center justify-between gap-2 px-3 text-start text-sm disabled:text-neutral-400">
                    <span className="font-bold">{s.name}</span>
                    <span className="text-neutral-500">{s.live ? s.city : t("map.soon")}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <p className="bg-white px-4 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-xs text-neutral-500">{t("map.pickSociety")}</p>
    </div>
  );
};

export default AllSocietiesPage;
