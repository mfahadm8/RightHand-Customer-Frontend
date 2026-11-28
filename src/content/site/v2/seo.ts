/**
 * Title and description per prerendered route. Key "" is home. Read by scripts/prerender.mjs through
 * src/entry-server.tsx and by CiSiteLayout on client navigation. Keys are fixed (they are the routes);
 * only title/description text may change. Owner: builder "content-faq-seo".
 */
import { LEGAL_ENTITY } from "@/config/site";
import type { PageSeo } from "./types";


export const SEO: Record<string, PageSeo> = {
  "": {
    path: "/",
    title: "RightHand: WhatsApp assistant for property dealers in Pakistan",
    description:
      "Replies to new buyers on your own WhatsApp number when you're busy, quotes only prices you confirmed, and hands every deal back to you. Managed by Varcaz staff. First month PKR 5,000.",
  },
  "how-it-works": {
    path: "/how-it-works",
    title: "How RightHand works | RightHand",
    description:
      "From a buyer's first message to your handoff: replies only when you haven't, one-tap price checks, and guardrails that stop wrong quotes.",
  },
  features: {
    path: "/features",
    title: "Features | RightHand",
    description:
      "Every RightHand feature, ready for pilot and coming soon: buyer replies, one-tap price checks, your WhatsApp assistant, buyer matching, number safety and data.",
  },
  onboarding: {
    path: "/onboarding",
    title: "Getting started | RightHand",
    description:
      "A 15-minute demo, a 2.5-hour in-person setup in Lahore, a phone-only WhatsApp connect, and a first month for PKR 5,000.",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy | RightHand",
    description: "How RightHand collects, uses and protects business and buyer data.",
  },
  terms: {
    path: "/terms",
    title: "Terms of Use | RightHand",
    description: `The terms for using RightHand, a managed WhatsApp assistant by ${LEGAL_ENTITY}.`,
  },
  "data-deletion": {
    path: "/data-deletion",
    title: "Delete your data | RightHand",
    description:
      "How buyers and businesses can ask RightHand to delete their data, what is deleted, and how long it takes.",
  },
  "404": {
    path: "/404",
    title: "Page not found | RightHand",
    description: "This page isn't here. Let's get you back to RightHand.",
    noindex: true,
  },
};
