import { useEffect, useState } from "react";
import { fetchPlot, type PlotState } from "./plotData";

export function usePlot(code: string, handle: string): PlotState {
  const [state, setState] = useState<PlotState>({ kind: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: "loading" });
    fetchPlot(code, handle, controller.signal)
      .then((plot) => setState({ kind: "ready", plot }))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setState({ kind: err instanceof Error && err.message === "not_found" ? "not_found" : "error" });
      });
    return () => controller.abort();
  }, [code, handle]);
  return state;
}
