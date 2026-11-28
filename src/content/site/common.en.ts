import type { LinkItem } from "./types";

/** Copy shared by every page: the CTA, navigation, footer, final band and 404. */
export const cta = {
  label: "WhatsApp us for a free demo",
  shortLabel: "Free demo",
  planLabel: "Start for PKR 5,000",
  onboardingLabel: "Book my setup visit",
  microcopy: "15-min demo · we reply 10:00-23:00, 7 days · Lahore pilot",
  emailFallback: "Prefer email?",
  mobileBar: "WhatsApp us for a free demo",
  newTab: "(opens in a new tab)",
};

export const navLinks: LinkItem[] = [
  { label: "How it works", to: "/how-it-works" },
  { label: "Features", to: "/features" },
  { label: "Onboarding", to: "/onboarding" },
  { label: "Pricing", to: "/#pricing" },
  { label: "FAQ", to: "/#faq" },
];

export const nav = {
  homeLabel: "RightHand home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  menuTitle: "Menu",
  skipLink: "Skip to content",
};

export const footer = {
  productTitle: "Product",
  companyTitle: "Company",
  legalTitle: "Legal",
  runBy: (entity: string) => `RightHand is a service run by ${entity}`,
  whatsappUs: "WhatsApp us",
  legalLinks: [
    { label: "Privacy policy", to: "/privacy" },
    { label: "Terms of use", to: "/terms" },
    { label: "Delete your data", to: "/data-deletion" },
  ] as LinkItem[],
  bottomLine: (entity: string) =>
    `© 2026 ${entity}. Works with the official WhatsApp Business Platform. WhatsApp is a trademark of Meta Platforms, Inc.; RightHand is not affiliated with or endorsed by Meta.`,
};

export const finalBand = {
  title: "Your next buyer is messaging tonight. Who will reply?",
  body: "Send us a WhatsApp. We'll show you RightHand in 15 minutes, check it fits, then visit your office and set it up in one sitting. *Pehla mahina sirf PKR 5,000.*",
};

export const notFound = {
  title: "This page isn't here.",
  body: "Let's get you back.",
  links: [
    { label: "Home", to: "/" },
    { label: "How it works", to: "/how-it-works" },
  ] as LinkItem[],
};

export const legalBackLink = "← Back to RightHand";

export const statusLabels = {
  ready: "Ready for pilot",
  soon: "Coming soon",
  illustrative: "Illustrative",
};

export const mockText = {
  undo: "Undo · 10 min",
  replyButtons: "Reply buttons",
};
