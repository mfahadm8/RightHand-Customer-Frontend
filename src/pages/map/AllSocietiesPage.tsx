/** Spec 0053: the map root with no society: every society on one map, a search by society name, and
 * Dealer sign in. A society link (`/<society>`) or a plot link opens that society directly. */
import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorBoundary from "@/components/shared/ErrorBoundary";
import { useLang } from "@/i18n/useLang";
import PageStatus from "@/pages/listing/components/PageStatus";
import MapHeader from "./MapHeader";
import SocietyFinder from "./SocietyFinder";
import { fetchSocieties, type Society } from "./societies";

const SocietiesCanvas = lazy(() => import("./SocietiesCanvas"));

const AllSocietiesPage = () => {
  const { lang, t, dir } = useLang();
  const go = useNavigate();
  const [list, setList] = useState<Society[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    document.title = t("map.allTitle");
    fetchSocieties().then(setList, () => setFailed(true));
  }, [t]);
  const open = useCallback((id: string) => go(`/${id}`), [go]);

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
          <SocietyFinder list={list} t={t} onOpen={open} />
        </div>
      </div>
      <p className="bg-white px-4 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-xs text-neutral-500">{t("map.pickSociety")}</p>
    </div>
  );
};

export default AllSocietiesPage;
