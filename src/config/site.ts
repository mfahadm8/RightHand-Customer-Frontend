/** Public site settings. Values come from VITE_* build variables (see .env.example). */
export const CONTACT_EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL || "contact@varcaz.com";
export const LEGAL_ENTITY: string = import.meta.env.VITE_LEGAL_ENTITY ?? "Varcaz";
/** Backend API origin for public listing data, e.g. https://api.example.com. Empty means this site's own origin. */
export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? "";
/** Where listing tours live: <base>/tours/<listing code>/tour.json. Empty means this site's own origin. */
export const TOURS_BASE_URL: string = import.meta.env.VITE_TOURS_BASE_URL ?? "";
/** The 360 tour page (spec 0002) is off unless this is "true". */
export const TOURS_ENABLED: boolean = import.meta.env.VITE_TOURS_ENABLED === "true";
/** "Get plot links with your own number" on plot pages (spec 0021): dealer signup on the portal (app.righthand.pk, decisions 2026-12-17). */
export const DEALER_SIGNUP_URL: string = import.meta.env.VITE_DEALER_SIGNUP_URL || "https://app.righthand.pk/signup";
/** ArcGIS Location Platform API key (basemap privilege, locked to our domains) that licenses the Esri imagery. Public by design. */
export const ESRI_KEY: string = import.meta.env.VITE_ESRI_KEY ?? "";
/** Today's Esri World Imagery tiles: licensed through the key when set; the keyless public endpoint is for local dev only. */
export const ESRI_TILES: string = ESRI_KEY
  ? `https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?token=${encodeURIComponent(ESRI_KEY)}`
  : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
/** Google Map Tiles API key (Map Tiles only, locked to *.righthand.pk, capped at 3,000 tiles a day): today's satellite. Public by design; empty = Esri. */
export const GOOGLE_TILES_KEY: string = import.meta.env.VITE_GOOGLE_TILES_KEY ?? "";
/** The buyer privacy notice on righthand.pk (route `/privacy` in the public website). */
export const PRIVACY_URL = "https://righthand.pk/privacy";
/** Spec 0053: Dealer sign in on the map pages: the dealer portal. */
export const DEALER_SIGNIN_URL: string = import.meta.env.VITE_DEALER_SIGNIN_URL || "https://app.righthand.pk";
/** Spec 0055: a dealer's sign-up from a plot, landing back on that plot in the portal. */
export const dealerSignupUrl = (code: string) =>
  `${DEALER_SIGNIN_URL.replace(/\/+$/, "")}/signup?next=${encodeURIComponent(`/map?plot=${code}`)}`;
/** Backend spec 0062: Share always goes through the portal's sign-in (one-tap Google); sign-up passes a
 * signed-in dealer straight to `next`, where the portal makes the dealer's own link to this plot. */
export const dealerShareUrl = (code: string, society: string) =>
  `${DEALER_SIGNIN_URL.replace(/\/+$/, "")}/signup?next=${encodeURIComponent(`/map?${new URLSearchParams({ society, plot: code, share: "1" })}`)}`;
/** Backend spec 0062: after a few plot searches, the same sign-in, landing on this society's map. */
export const dealerMapUrl = (society: string) =>
  `${DEALER_SIGNIN_URL.replace(/\/+$/, "")}/signup?next=${encodeURIComponent(`/map?${new URLSearchParams({ society })}`)}`;
/** The public map's origin (the backend's `MAP_ORIGIN`): a dealer map's QR code points here, whichever host the page was opened on. */
export const MAP_ORIGIN: string = (import.meta.env.VITE_MAP_ORIGIN || "https://map.righthand.pk").replace(/\/+$/, "");
/** Spec 0057: `<name>.<root>` hosts are office pages (the backend's `subdomain_root`); empty turns them off. */
export const SUBDOMAIN_ROOT: string = (import.meta.env.VITE_SUBDOMAIN_ROOT ?? "").toLowerCase();
