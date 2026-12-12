import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useLang } from "@/i18n/useLang";
import { track } from "@/tracking/track";
import PageStatus from "@/pages/listing/components/PageStatus";
import MapDialog from "@/pages/plot/MapDialog";
import type { PlotSnapshot } from "@/pages/plot/plotData";
import { centreOf, fetchIndex } from "@/pages/plot/societyMap";

type State = { kind: "loading" } | { kind: "ready"; plot: PlotSnapshot } | { kind: "error" };
const SAFE = /^[a-z0-9-]{1,60}$/;

/** Spec 0050: the whole society map for anyone, `/map/<society>`, the same map a plot link opens. */
const SocietyMapPage = () => {
  const { society = "" } = useParams();
  const { lang, t, dir } = useLang();
  const [state, setState] = useState<State>({ kind: "loading" });
  useEffect(() => {
    let live = true;
    const url = `/m/${society}/map.json`;
    if (!SAFE.test(society)) return setState({ kind: "error" });
    fetchIndex(url).then((i) => {
      const centroid = centreOf(i);
      if (!live) return;
      if (!centroid) return setState({ kind: "error" });
      document.title = t("plot.map.title", { society: i.society.name });
      track("page_open", { listing_code: `map-${society}`, source: null });
      setState({ kind: "ready", plot: {
        code: "", society: i.society.name, block: "", street: null, plot_no: "", size: null, dim: null, features: [],
        distances_m: {}, centroid, outline: [], business: null, disclaimer: "", possession: null, directions: null, map_url: url,
        imagery: { tile_url: "", attribution: "Esri", versions: [] },
      } });
    }, () => live && setState({ kind: "error" }));
    return () => { live = false; };
  }, [society, t]);

  return (
    <div lang={lang} dir={dir}>
      {state.kind === "loading" && <div className="p-4"><PageStatus busy title={t("plot.map.loading")} /></div>}
      {state.kind === "error" && <div className="p-4"><PageStatus title={t("map.notFound")} /></div>}
      {state.kind === "ready" && <MapDialog plot={state.plot} t={t} />}
    </div>
  );
};

export default SocietyMapPage;
