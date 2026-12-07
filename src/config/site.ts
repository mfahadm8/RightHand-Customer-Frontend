/** Public site settings. Values come from VITE_* build variables (see .env.example). */
export const CONTACT_EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL || "contact@varcaz.com";
export const LEGAL_ENTITY: string = import.meta.env.VITE_LEGAL_ENTITY ?? "Varcaz";
/** Backend API origin for public listing data, e.g. https://api.example.com. Empty means this site's own origin. */
export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? "";
