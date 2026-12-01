import { useCallback, useEffect, useState } from "react";
import {
  fetchPublicListing,
  ListingRequestError,
  type ListingFetchError,
  type PublicListing,
} from "@/api/publicListing";

export type ListingState =
  | { kind: "loading" }
  | { kind: "ready"; listing: PublicListing }
  | { kind: ListingFetchError };

/** Loads a listing by slug; `retry` fetches again. Offline is detected from navigator.onLine too. */
export function useListing(slug: string) {
  const [state, setState] = useState<ListingState>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: "loading" });
    fetchPublicListing(slug, controller.signal)
      .then((listing) => setState({ kind: "ready", listing }))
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
