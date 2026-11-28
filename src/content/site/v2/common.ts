/** Copy shared by every page: navigation, header/footer CTA, footer, 404 and legal back link. Owner: foundation. */
import type { CtaContent, DarkHeroContent, LinkItem } from "./types";

export const CTA_LABEL = "Start on WhatsApp";

export const headerCta: CtaContent = { label: CTA_LABEL, context: "home" };

export const navLinks: LinkItem[] = [
  { label: "Home", to: "/" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Features", to: "/features" },
  { label: "Onboarding", to: "/onboarding" },
];

export const nav = {
  homeLabel: "RightHand home",
  toggleMenu: "Toggle menu",
  skipLink: "Skip to content",
};

export const footer = {
  productTitle: "RightHand",
  legalTitle: "Legal",
  getStartedTitle: "Get started",
  getStartedBody: "Send us a WhatsApp. We show you RightHand on a short call, then help you connect it on your phone.",
  whatsappUs: "WhatsApp us",
  cta: { label: CTA_LABEL, context: "home" } as CtaContent,
  legalLinks: [
    { label: "Privacy policy", to: "/privacy" },
    { label: "Terms of use", to: "/terms" },
    { label: "Delete your data", to: "/data-deletion" },
  ] as LinkItem[],
  runBy: (entity: string) => `RightHand is a service run by ${entity}`,
  bottomLine: (entity: string) =>
    `© 2026 ${entity}. Works with the official WhatsApp Business Platform. WhatsApp is a trademark of Meta Platforms, Inc.; RightHand is not affiliated with or endorsed by Meta.`,
};

export const notFound: DarkHeroContent & { links: LinkItem[] } = {
  eyebrow: "Page not found",
  title: "This page isn't here.",
  description: "The link may be old. Go back home or see how RightHand works.",
  cta: { label: CTA_LABEL, context: "notFound" },
  links: [
    { label: "Home", to: "/" },
    { label: "How it works", to: "/how-it-works" },
  ],
};

export const legalBackLink = "← Back to RightHand";
