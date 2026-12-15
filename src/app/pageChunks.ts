/** Page chunks main.tsx may start early; AppRoutes lazy-loads the same imports. */
export const loadListingPage = () => import("@/pages/listing/ListingPage");
export const loadMapPage = () => import("@/pages/map/SocietyMapPage");

/** Starts a listing or map link's page chunk while its strings load, so the two do not queue (3G). */
export const preloadPage = (path: string) =>
  void (path.startsWith("/l/") ? loadListingPage : path.startsWith("/map/") ? loadMapPage : null)?.().catch(() => {});
