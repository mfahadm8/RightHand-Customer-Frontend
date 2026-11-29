/** Public site settings. Values come from VITE_* build variables (see .env.example). */
export const CONTACT_EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL || "contact@varcaz.com";
export const LEGAL_ENTITY: string = import.meta.env.VITE_LEGAL_ENTITY ?? "Varcaz";
/** Where listing tours live: <base>/tours/<listing code>/tour.json. Empty means this site's own origin. */
export const TOURS_BASE_URL: string = import.meta.env.VITE_TOURS_BASE_URL ?? "";
