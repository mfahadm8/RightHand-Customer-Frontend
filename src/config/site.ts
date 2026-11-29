/** Public site settings. Values come from VITE_* build variables (see .env.example). */
export const CONTACT_EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL || "contact@varcaz.com";
export const LEGAL_ENTITY: string = import.meta.env.VITE_LEGAL_ENTITY || "Varcaz (SMC-Private) Limited";
/** SECP corporate unique identification number of the legal entity. */
export const LEGAL_REG: string = import.meta.env.VITE_LEGAL_REG || "SECP CUIN 0263788";
/** Sales WhatsApp number, digits only in international format (e.g. 923001234567). Empty = email fallback. */
export const SALES_WHATSAPP: string = (import.meta.env.VITE_SALES_WHATSAPP || "").replace(/\D/g, "");
/** Postal address for the footer and legal pages. The line is hidden when empty. */
export const BUSINESS_ADDRESS: string = import.meta.env.VITE_BUSINESS_ADDRESS || "House no. 908, Street no. 12, Kashmir Colony, near Railway Station, Taxila, District Rawalpindi, Punjab, Pakistan";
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

/**
 * Pre-filled first message. It matches the button ("Start on WhatsApp"): the dealer says he wants to start and
 * names his area. No "____" blanks to edit, no "demo" (the next step is a WhatsApp chat with staff).
 */
const HOME_PREFILL = "Assalam o alaikum. I want to start RightHand. My area:";

/** Static prefill text only. Never put personal data in a CTA link. */
export const PREFILL: Record<CtaContext, string> = {
  home: HOME_PREFILL,
  howItWorks: "Assalam o alaikum. I read how RightHand works and I want to start. My area:",
  features: "Assalam o alaikum. I saw the RightHand features and I want to start. My area:",
  onboarding: HOME_PREFILL,
  planSolo: "Assalam o alaikum. I want to start RightHand on the Solo plan. My area:",
  planOffice: "Assalam o alaikum. I want to start RightHand on the Office plan. My office area:",
  notFound: HOME_PREFILL,
};

/** True when the CTA opens WhatsApp. False on a build without VITE_SALES_WHATSAPP: the CTA then opens email. */
export const CTA_IS_WHATSAPP: boolean = SALES_WHATSAPP.length > 0;

/** Button label for the one CTA: the content label when WhatsApp is set, an honest "Email us" otherwise. */
export function ctaLabel(label: string): string {
  return CTA_IS_WHATSAPP ? label : "Email us";
}

/** Screen-reader suffix that says where the CTA goes. */
export const CTA_SR_SUFFIX: string = CTA_IS_WHATSAPP ? " (opens WhatsApp in a new tab)" : " (opens your email app)";

/** The one CTA link: WhatsApp when a sales number is set, otherwise email. It never breaks. */
export function ctaHref(context: CtaContext): string {
  const text = encodeURIComponent(PREFILL[context]);
  if (SALES_WHATSAPP) return `https://wa.me/${SALES_WHATSAPP}?text=${text}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Start RightHand")}&body=${text}`;
}

/** "+923001234567" style display of the sales number, or "" when unset. */
export const SALES_WHATSAPP_DISPLAY: string = SALES_WHATSAPP ? `+${SALES_WHATSAPP}` : "";
