/**
 * SEO per prerendered route, plus the JSON-LD the site publishes. Owner: builder "copy:seo".
 *
 * - `SEO`: title, meta description and Open Graph title/description per route. Key "" is home. Read by
 *   scripts/prerender.mjs (through src/entry-server.tsx) and by CiSiteLayout on client navigation. Keys are
 *   fixed (they are the routes). Entries are `RouteSeo`, which extends the frozen `PageSeo`, so
 *   `Record<string, PageSeo>` consumers keep working.
 * - `OG_IMAGE`: the 1200x630 share card (public/og-righthand.png).
 * - `jsonLdForRoute(key)`: Organization + Product (PKR offers) on every route, FAQPage on the routes whose
 *   page renders a FAQ from faq.ts. SSR safe: plain data, no window or document.
 *
 * Copy rules (docs/website/product-facts.md): claim only section 2, no banned words (section 8), no stats,
 * ratings or reviews. Titles stay under 60 characters, descriptions under 160.
 */
import { BUSINESS_ADDRESS, CONTACT_EMAIL, LEGAL_ENTITY, SITE_URL } from "@/config/site";
import { homeFaq, howItWorksFaq, onboardingFaq } from "./faq";
import type { FaqSectionContent, PageSeo } from "./types";

/** PageSeo plus Open Graph text. The OG fields fall back to title/description when a consumer ignores them. */
export interface RouteSeo extends PageSeo {
  /** og:title and twitter:title. Shorter and less keyword-led than <title>. */
  ogTitle: string;
  /** og:description and twitter:description. Written for a WhatsApp or Facebook link preview. */
  ogDescription: string;
}

/** Share card, 1200x630, made in the Calls Insight visual style. Path is relative to the site root. */
export const OG_IMAGE = {
  path: "/og-righthand.png",
  url: `${SITE_URL}/og-righthand.png`,
  width: 1200,
  height: 630,
  alt: "RightHand: a buyer asks the rate on WhatsApp, the dealer confirms with one tap, the buyer gets the confirmed demand.",
} as const;

export const SEO: Record<string, RouteSeo> = {
  "": {
    path: "/",
    title: "RightHand: WhatsApp assistant for property dealers",
    description:
      "Answers new buyers on your own WhatsApp number when you're busy, quotes only demand you confirmed, and hands deal talk to you. First month PKR 5,000.",
    ogTitle: "Your buyers get an answer, even when you're on site",
    ogDescription:
      "RightHand replies on your own WhatsApp number, checks the rate with you in one tap, and quotes only confirmed demand. First month PKR 5,000.",
  },
  "how-it-works": {
    path: "/how-it-works",
    title: "How RightHand works | WhatsApp for property dealers",
    description:
      "A buyer writes. RightHand waits for you first, checks the rate with you in one tap, quotes only confirmed demand, and hands bargaining and calls to you.",
    ogTitle: "How RightHand answers buyers on your number",
    ogDescription:
      "It waits for you first, checks the rate with one tap, quotes only confirmed demand, and hands the buyer to you with a short card.",
  },
  features: {
    path: "/features",
    title: "Features | RightHand for property dealers",
    description:
      "Replies on your own number, one-tap rate checks with a 10-minute Undo, a short handoff card for deal talk, a hot list of what buyers asked, and buyer matching.",
    ogTitle: "What RightHand does for a property dealer",
    ogDescription:
      "Replies to new buyers, confirms stock with one tap, hands warm buyers to you, and shows what buyers asked for when you type hot.",
  },
  onboarding: {
    path: "/onboarding",
    title: "Get started with RightHand | Setup and pricing",
    description:
      "Start on WhatsApp, connect your number on your own phone in a few taps, no QR code and no credit card. Staff set up your stock. First month PKR 5,000.",
    ogTitle: "Start RightHand on your own WhatsApp number",
    ogDescription:
      "Same number, same app. Connect on your phone, confirm your stock, and pay PKR 5,000 for the first month. No credit card.",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy | RightHand",
    description: "How RightHand collects, uses, keeps and protects dealer and buyer data from WhatsApp chats.",
    ogTitle: "RightHand privacy policy",
    ogDescription: "How RightHand handles dealer and buyer data.",
  },
  terms: {
    path: "/terms",
    title: "Terms of Use | RightHand",
    description: `The terms for using RightHand, the managed WhatsApp assistant for property dealers by ${LEGAL_ENTITY}.`,
    ogTitle: "RightHand terms of use",
    ogDescription: `The terms for using RightHand by ${LEGAL_ENTITY}.`,
  },
  "data-deletion": {
    path: "/data-deletion",
    title: "Delete your data | RightHand",
    description:
      "How buyers and dealers can ask RightHand to delete their data, what is deleted, and how long it takes.",
    ogTitle: "Delete your RightHand data",
    ogDescription: "How to ask RightHand to delete your data.",
  },
  "404": {
    path: "/404",
    title: "Page not found | RightHand",
    description: "This page isn't here. Go back to RightHand, the WhatsApp assistant for property dealers.",
    ogTitle: "Page not found | RightHand",
    ogDescription: "This page isn't here.",
    noindex: true,
  },
};

/* ------------------------------------------------------------------ JSON-LD */

type JsonLdObject = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const PRODUCT_ID = `${SITE_URL}/#product`;

export const organizationJsonLd: JsonLdObject = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "RightHand",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  email: CONTACT_EMAIL,
  description: "A managed WhatsApp assistant for property dealers in Pakistan.",
  areaServed: { "@type": "Country", name: "Pakistan" },
  parentOrganization: { "@type": "Organization", name: LEGAL_ENTITY },
  ...(BUSINESS_ADDRESS ? { address: BUSINESS_ADDRESS } : {}),
};

/** One monthly plan as a schema.org Offer, with the PKR 5,000 first month as a second price spec. */
const planOffer = (name: string, monthly: number, description: string): JsonLdObject => ({
  "@type": "Offer",
  name,
  description,
  url: `${SITE_URL}/onboarding`,
  price: monthly,
  priceCurrency: "PKR",
  availability: "https://schema.org/PreOrder",
  areaServed: { "@type": "Country", name: "Pakistan" },
  seller: { "@id": ORG_ID },
  priceSpecification: [
    {
      "@type": "UnitPriceSpecification",
      name: "Monthly fee",
      price: monthly,
      priceCurrency: "PKR",
      unitCode: "MON",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
    {
      "@type": "UnitPriceSpecification",
      name: "First month",
      price: 5000,
      priceCurrency: "PKR",
      unitCode: "MON",
      billingDuration: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
  ],
});

export const productJsonLd: JsonLdObject = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": PRODUCT_ID,
  name: "RightHand",
  description:
    "Answers new buyers on a property dealer's own WhatsApp number, confirms stock with the dealer by one tap, quotes only confirmed demand and hands deal talk to the dealer. All WhatsApp and hosting costs included. No credit card.",
  url: `${SITE_URL}/`,
  image: OG_IMAGE.url,
  category: "WhatsApp assistant for property dealers",
  brand: { "@type": "Brand", name: "RightHand" },
  manufacturer: { "@id": ORG_ID },
  offers: [
    planOffer("Solo", 15000, "For a dealer who runs his own phone. First month PKR 5,000."),
    planOffer(
      "Office",
      25000,
      "For an office where a munshi or family member also holds the phone. First month PKR 5,000.",
    ),
  ],
};

/** Routes whose page renders a FAQ section from faq.ts. Keys match SEO keys. */
export const FAQ_BY_ROUTE: Record<string, FaqSectionContent> = {
  "": homeFaq,
  "how-it-works": howItWorksFaq,
  onboarding: onboardingFaq,
};

export const faqPageJsonLd = (faq: FaqSectionContent): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

/** Every JSON-LD block for a route key: Organization and Product always, FAQPage where the page has a FAQ. */
export function jsonLdForRoute(key: string): JsonLdObject[] {
  if (SEO[key]?.noindex) return [organizationJsonLd];
  const faq = FAQ_BY_ROUTE[key];
  return faq ? [organizationJsonLd, productJsonLd, faqPageJsonLd(faq)] : [organizationJsonLd, productJsonLd];
}

/** Serialised for a <script type="application/ld+json">; "<" is escaped so copy can never close the tag. */
export const jsonLdScript = (data: JsonLdObject): string => JSON.stringify(data).replace(/</g, "\\u003c");
