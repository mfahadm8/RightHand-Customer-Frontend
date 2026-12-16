import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/useLang";
import { send, sendOpen } from "@/tracking/beacon";
import PageStatus from "@/pages/listing/components/PageStatus";
import LanguageSwitch from "@/pages/listing/components/LanguageSwitch";
import DealerBar from "@/pages/plot/DealerBar";
import { fetchOffice, mergeStock } from "@/pages/office/office";
import { fetchMyPlots, isStale, type MyPlots } from "./myPlots";

type State = { kind: "loading" } | { kind: "ready"; data: MyPlots } | { kind: "not_found" | "error" };

/** My plots (spec 0049): one link with all of a Gold dealer's live plots. Static file, no login.
 * Spec 0057: with `office`, the office's dealers merged under its title, each card with its dealer. */
const MyPlotsPage = ({ office = "" }: { office?: string }) => {
  const { handle = "" } = useParams();
  const { lang, t, setLang, dir, locale } = useLang();
  const [state, setState] = useState<State>({ kind: "loading" });
  useEffect(() => {
    const ctrl = new AbortController();
    (office ? fetchOffice(office, ctrl.signal).then(mergeStock) : fetchMyPlots(handle, ctrl.signal)).then(
      (data) => setState({ kind: "ready", data }),
      (e: unknown) => !ctrl.signal.aborted && setState({ kind: e instanceof Error && e.message === "not_found" ? "not_found" : "error" }),
    );
    return () => ctrl.abort();
  }, [handle, office]);
  const data = state.kind === "ready" ? state.data : null;
  useEffect(() => (data ? sendOpen({ d: data.handles ?? handle }) : undefined), [data, handle]);
  useEffect(() => {
    if (data) document.title = data.title ?? t("mine.title", { name: data.business.name });
  }, [data, t]);
  const day = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString(locale, { day: "numeric", month: "short" });
  // Freshest first, so the dealer's best foot is forward.
  const plots = data ? [...data.plots].sort((a, b) => b.confirmed.localeCompare(a.confirmed)) : [];

  return (
    <div lang={lang} dir={dir} className="min-h-screen bg-neutral-50 pb-10 text-neutral-900">
      {state.kind === "loading" && <div className="p-4"><PageStatus busy title={t("mine.loading")} /></div>}
      {office && state.kind !== "loading" && !data && <div className="p-4"><PageStatus title={t("office.notActive")} /></div>}
      {!office && state.kind === "not_found" && <div className="p-4"><PageStatus title={t("mine.notFound.title")} body={t("mine.notFound.body")} /></div>}
      {!office && state.kind === "error" && <div className="p-4"><PageStatus title={t("plot.error.title")} body={t("plot.error.body")} /></div>}
      {data && (
        <>
          {!data.title && <DealerBar business={data.business} society={data.society} t={t} />}
          <main className="mx-auto max-w-[720px] space-y-3 px-4 pt-4">
            <h1 className="text-3xl font-bold leading-tight">{data.title ?? t("mine.title", { name: data.business.name })}</h1>
            <p className="text-sm text-neutral-500">{t("mine.count", { n: String(plots.length), society: data.society })}</p>
            {plots.length === 0 && <p className="rounded-xl border border-neutral-100 bg-white p-3 text-sm">{t("mine.empty")}</p>}
            {plots.map((p) => {
              const stale = isStale(p.confirmed);
              const facts = [p.size, ...p.features.map((f) => t(`plot.feature.${f}` as "plot.feature.corner"))];
              return (
                <a key={p.code} href={p.wa} target="_blank" rel="noopener noreferrer" data-testid="my-plot"
                  onClick={() => send("wa", { p: p.code, ...(p.d && { d: p.d }) })}
                  className={`flex min-h-16 items-center gap-3 rounded-xl border border-neutral-100 bg-white p-3${stale ? " opacity-60" : ""}`}>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{p.block}</p>
                    {p.by && <p className="text-sm font-semibold text-neutral-600" data-testid="plot-dealer">{p.by}</p>}
                    <p className="text-sm">{facts.join(" · ")}</p>
                    <p className={`mt-0.5 text-xs ${stale ? "font-bold text-primary-700" : "text-secondary-700"}`}>
                      {stale ? t("mine.stale") : t("mine.confirmed", { date: day(p.confirmed) })}
                    </p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 text-sm font-bold"><MessageCircle aria-hidden="true" className="h-5 w-5" />{t("mine.ask")}</span>
                </a>
              );
            })}
          </main>
          <footer className="mx-4 mt-5 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
            <p>{t("plot.mapBy")}</p>
            <LanguageSwitch lang={lang} label={t("lang.switchTo")} ariaLabel={t("lang.switchLabel")} onChange={setLang} />
          </footer>
        </>
      )}
    </div>
  );
};

export default MyPlotsPage;
