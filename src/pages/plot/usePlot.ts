import { useCallback, useEffect, useState } from "react";
import { fetchPlot, type PlotState } from "./plotData";

export function usePlot(code: string, handle: string) {
  const [state, setState] = useState<PlotState>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: "loading" });
    fetchPlot(code, handle, controller.signal)
      .then((plot) => setState({ kind: "ready", plot }))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setState({ kind: err instanceof Error && err.message === "not_found" ? "not_found" : "error" });
      });
    return () => controller.abort();
  }, [code, handle, attempt]);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { state, retry };
}
