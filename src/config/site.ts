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
/** Spec 0064: the map's sign-in, login refresh and menu go through the portal and come back to this page
 * (`back`, read at the tap). The login itself lives in cookies on righthand.pk (`src/pages/map/login.ts`). */
const portal = (path: string) => `${DEALER_SIGNIN_URL.replace(/\/+$/, "")}${path}`;
const back = () => encodeURIComponent(window.location.href);
export const signInUrl = () => portal(`/google?back=${back()}`);
export const refreshUrl = () => portal(`/refresh?back=${back()}`);
export const signOutUrl = () => portal(`/signout?back=${back()}`);
export const profileUrl = () => portal(`/setup?back=${back()}`);
export const sharedUrl = () => portal(`/shared?back=${back()}`);
export const upgradeUrl = () => portal(`/gold?back=${back()}`);
/** The portal's two Cognito app clients (password and Google, backend spec 0058): public ids, which name the
 * login cookies. Empty: no one is ever signed in on the map. */
export const cognitoClientIds = (): string[] => [import.meta.env.VITE_COGNITO_CLIENT_ID, import.meta.env.VITE_COGNITO_GOOGLE_CLIENT_ID].filter(Boolean);
/** The public map's origin (the backend's `MAP_ORIGIN`): a dealer map's QR code points here, whichever host the page was opened on. */
export const MAP_ORIGIN: string = (import.meta.env.VITE_MAP_ORIGIN || "https://map.righthand.pk").replace(/\/+$/, "");
/** Spec 0057: `<name>.<root>` hosts are office pages (the backend's `subdomain_root`); empty turns them off. */
export const SUBDOMAIN_ROOT: string = (import.meta.env.VITE_SUBDOMAIN_ROOT ?? "").toLowerCase();
