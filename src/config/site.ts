/** Public site settings. Values come from VITE_* build variables (see .env.example). */
export const CONTACT_EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL || "contact@varcaz.com";
export const LEGAL_ENTITY: string = import.meta.env.VITE_LEGAL_ENTITY || "Varcaz";
/** Sales WhatsApp number, digits only in international format (e.g. 923001234567). Empty = email fallback. */
export const SALES_WHATSAPP: string = (import.meta.env.VITE_SALES_WHATSAPP || "").replace(/\D/g, "");
/** Postal address for the footer and legal pages. The line is hidden when empty. */
export const BUSINESS_ADDRESS: string = import.meta.env.VITE_BUSINESS_ADDRESS || "";
export const SITE_URL: string = (import.meta.env.VITE_SITE_URL || "https://righthand.pk").replace(/\/$/, "");
/** Optional founder name for the "talk to us directly" line on home. Shown only with a sales number. */
export const FOUNDER_NAME: string = import.meta.env.VITE_FOUNDER_NAME || "";

export type CtaContext =
  | "home"
  | "howItWorks"
  | "features"
  | "onboarding"
  | "planSolo"
  | "planOffice"
  | "notFound";

const HOME_PREFILL = "Assalam o alaikum. I'm a property dealer in ____. I'd like a RightHand demo.";

/** Static prefill text only. Never put personal data in a CTA link. */
export const PREFILL: Record<CtaContext, string> = {
  home: HOME_PREFILL,
  howItWorks: "Assalam o alaikum. I read how RightHand works. I'm a dealer in ____ and I'd like a demo.",
  features: "Assalam o alaikum. I saw the RightHand features page. I'm a dealer in ____ and I'd like a demo.",
  onboarding: "Assalam o alaikum. I'd like to book a RightHand setup visit. I'm a dealer in ____.",
  planSolo: "Assalam o alaikum. I'm interested in the RightHand Solo plan. I'm a dealer in ____.",
  planOffice: "Assalam o alaikum. I'm interested in the RightHand Office plan for my office in ____.",
  notFound: HOME_PREFILL,
};

/** The one CTA link: WhatsApp when a sales number is set, otherwise email. It never breaks. */
export function ctaHref(context: CtaContext): string {
  const text = encodeURIComponent(PREFILL[context]);
  if (SALES_WHATSAPP) return `https://wa.me/${SALES_WHATSAPP}?text=${text}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("RightHand demo")}&body=${text}`;
}

/** "+923001234567" style display of the sales number, or "" when unset. */
export const SALES_WHATSAPP_DISPLAY: string = SALES_WHATSAPP ? `+${SALES_WHATSAPP}` : "";
