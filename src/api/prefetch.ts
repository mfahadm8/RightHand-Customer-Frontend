/**
 * The listing request started by the inline script in index.html (see scripts/listing-prefetch.js),
 * so the API round trip runs while the JavaScript bundle downloads. Used once, then cleared.
 */
interface ListingPrefetch {
  slug: string;
  response: Promise<Response>;
}

declare global {
  interface Window {
    __listingPrefetch?: ListingPrefetch;
  }
}

/** Returns the pre-started request for this slug, once; null when there is none. */
export function takePrefetchedListing(slug: string): Promise<Response> | null {
  if (typeof window === "undefined") return null;
  const prefetch = window.__listingPrefetch;
  if (!prefetch) return null;
  delete window.__listingPrefetch;
  return prefetch.slug === slug ? prefetch.response : null;
}
