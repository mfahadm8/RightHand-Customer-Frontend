/** Page chunks main.tsx may start early; AppRoutes lazy-loads the same imports. */
export const loadListingPage = () => import("@/pages/listing/ListingPage");
export const loadMapPage = () => import("@/pages/map/SocietyMapPage");
export const loadAllSocietiesPage = () => import("@/pages/map/AllSocietiesPage");

/** Paths with their own first segment; any other path is a society map (`/<society>`, `/<society>/<handle>`). */
const OTHER = /^\/(l|p|d|privacy|terms|data-deletion)(\/|$)/;

/** The loader a path's page needs, or null when it has none to start early. */
export const pageLoader = (path: string) =>
  path.startsWith("/l/") ? loadListingPage : path === "/" ? loadAllSocietiesPage : OTHER.test(path) ? null : loadMapPage;

/** Starts a listing or map link's page chunk while its strings load, so the two do not queue (3G). */
export const preloadPage = (path: string) => void pageLoader(path)?.().catch(() => {});
