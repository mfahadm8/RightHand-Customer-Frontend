/** Page chunks main.tsx may start early; AppRoutes lazy-loads the same imports. */
import { withStrings } from "@/i18n/i18n";
import { OFFICE } from "@/pages/office/host";
export const loadListingPage = withStrings(() => import("@/pages/listing/ListingPage"));
/** The map page starts on its core strings (i18n.ts); every other page waits for all of them. */
export const loadMapPage = () => import("@/pages/map/SocietyMapPage");
export const loadAllSocietiesPage = withStrings(() => import("@/pages/map/AllSocietiesPage"));
export const loadMyPlotsPage = withStrings(() => import("@/pages/dealer/MyPlotsPage"));

/** Paths with their own first segment; any other path is a society map (`/<society>`, `/<society>/<handle>`). */
const OTHER = /^\/(l|p|d|privacy|terms|data-deletion)(\/|$)/;

/** The loader a path's page needs, or null when it has none to start early; `/` on an office host
 * (spec 0057) is the office's My plots page. */
export const pageLoader = (path: string, office = OFFICE) =>
  path.startsWith("/l/") ? loadListingPage : path === "/" ? (office ? loadMyPlotsPage : loadAllSocietiesPage) : OTHER.test(path) ? null : loadMapPage;

/** Starts a listing or map link's page chunk while its strings load, so the two do not queue (3G). */
export const preloadPage = (path: string) => void pageLoader(path)?.().catch(() => {});
