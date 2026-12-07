import { useCallback, useEffect, useState } from "react";
import {
  fetchPublicListing,
  ListingRequestError,
  type ListingFetchError,
  type PublicListing,
} from "@/api/publicListing";
import { takePrefetchedListing } from "@/api/prefetch";

export type ListingState =
  | { kind: "loading" }
  | { kind: "ready"; listing: PublicListing }
  | { kind: ListingFetchError };

/**
 * Loads a listing by slug; `retry` fetches again. The first load uses the request index.html
 * already started, when there is one. Offline is detected from navigator.onLine too.
 */
export function useListing(slug: string) {
  const [state, setState] = useState<ListingState>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: "loading" });
    const started = attempt === 0 ? takePrefetchedListing(slug) : null;
    fetchPublicListing(slug, controller.signal, started)
      .then((listing) => {
        if (!controller.signal.aborted) setState({ kind: "ready", listing });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const kind = err instanceof ListingRequestError ? err.kind : "error";
        const offline = typeof navigator !== "undefined" && navigator.onLine === false;
        setState({ kind: offline && kind !== "not_found" ? "offline" : kind });
      });
    return () => controller.abort();
  }, [slug, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { state, retry };
}
