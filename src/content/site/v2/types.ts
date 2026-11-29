/**
 * Content contracts for the v2 public site (Calls Insight design). One interface per section component in
 * src/components/ci/sections/. Owner: foundation. Builders read these; they never edit this file.
 *
 * Copy rules (docs/website/copy-process.md): eyebrow 3-7 words, heading 5-13 words with a concrete noun,
 * support 15-35 words, card title 3-7 words, card body 12-25 words, sentence case, no em dash, no invented
 * numbers. Roman Urdu only inside chat mockups (visual components), never in section copy.
 * Strings marked "RichText" may use **bold**, *italic* and `code`.
 */
import type { CtaContext } from "@/config/site";

export interface LinkItem {
  label: string;
  to: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

/** The one primary CTA of a view. Label is "Start on WhatsApp" unless a decision says otherwise. */
export interface CtaContent {
  label: string;
  context: CtaContext;
}

export interface CardText {
  title: string;
  body: string;
}

/** Shared head of most sections: green eyebrow, heading, support paragraph. */
export interface SectionHead {
  eyebrow: string;
  title: string;
  description: string;
}

// ---------- Heroes ----------

/** HomeHeroSection (CI home/components/Hero). Wide two-column hero; the right column is the journey animation. */
export interface HomeHeroContent {
  eyebrow: string;
  /** The h1. */
  title: string;
  /** 1-2 paragraphs. The first renders semibold (CI style). */
  paragraphs: string[];
  cta: CtaContent;
  /** Optional plain-text risk-reducer line under the CTA (not a link, not a second button). */
  note?: string;
}

/** PageHeroSection (CI shared/Hero). Light two-column hero for /features and /onboarding. */
export interface PageHeroContent {
  eyebrow: string;
  title: string;
  /** Semibold lead line. */
  description: string;
  /** Optional grey second paragraph. */
  details?: string;
  cta: CtaContent;
}

/** DarkHeroSection (CI security/components/Hero). Dark hero for /how-it-works and the 404 page. */
export interface DarkHeroContent {
  eyebrow: string;
  title: string;
  description: string;
  /** Omit for a hero without a button. */
  cta?: CtaContent;
}

// ---------- Home sections ----------

/** Icons available to WhoForSection cards (CI PeaceOfMind icons). */
export type WhoForIcon = "personal" | "guidance" | "coverage";

/** WhoForSection (CI PeaceOfMind). Dark section, copy left, 3 scrolling cards right. */
export interface WhoForContent extends SectionHead {
  cards: (CardText & { icon: WhoForIcon })[];
}

/** WhatItDoesSection (CI UnlockInsights). Three cards around a timeline. */
export interface WhatItDoesContent extends SectionHead {
  /** Left top card. Its media slot takes a visual (page passes one). */
  outcome: CardText;
  /** Left bottom card with the typewriter chat. Chat lines may be Roman Urdu (they are a chat mockup). */
  repeat: CardText & { chat: { assistant: string; dealer: string } };
  /** Right card with the orbit art. */
  compare: CardText & { artLabel: string };
}

export interface StepItem {
  title: string;
  /** 15-30 words. */
  body: string;
}

/** StepsSection (CI home/components/Pricing, which is a clickable 6-step method). */
export interface StepsContent extends SectionHead {
  /** 4-6 steps. */
  steps: StepItem[];
  /** 1-based step open on load (CI opens step 3). */
  defaultStep: number;
  /** Optional outline button in the detail panel. Omit when another CTA shares the view. */
  cta?: CtaContent;
}

/** AfterReplySection (CI TransformOrganization). Bento grid of four cards. */
export interface AfterReplyContent extends SectionHead {
  /** Dark wide card, top left. */
  coach: CardText;
  /** Red card, top right (no title in CI). */
  practice: { body: string };
  /** Dark card, bottom left. */
  benchmark: CardText;
  /** Green card, bottom right. */
  measure: CardText;
}

/** ProofSection (CI ShowMeProof). Two dark cards with art, then a red band. */
export interface ProofContent {
  eyebrow: string;
  title: string;
  cards: [CardText, CardText];
  /** Red band text. */
  band: string;
}

export interface PricingPlan {
  name: string;
  /** e.g. "PKR 15,000". */
  price: string;
  /** e.g. "/ month". */
  period: string;
  line: string;
  bullets: string[];
}

/** PricingSection (ShowMeProof layout: two dark plan cards, red band with the one CTA). */
export interface PricingContent extends SectionHead {
  plans: [PricingPlan, PricingPlan];
  /** cta is optional: omit it when another CTA closes the page (one primary CTA per view). */
  band: { lines: string[]; cta?: CtaContent };
}

/** SetupSection (CI CtaTrial). Portrait visual left, bullets and CTA right. */
export interface SetupContent {
  eyebrow: string;
  title: string;
  bullets: string[];
  cta?: CtaContent;
  imageAlt: string;
}

/** FinalCtaSection (CI Partner). Portrait visual left, closing copy and CTA right. */
export interface FinalCtaContent extends SectionHead {
  cta: CtaContent;
  imageAlt: string;
}

/** FaqSection (CI FAQ). Five real objections, answers 20-35 words. */
export interface FaqSectionContent extends SectionHead {
  items: FaqItem[];
  /** Optional line under the list, e.g. the privacy / data deletion links. */
  note?: { text: string; links: LinkItem[] };
}

// ---------- Inner-page sections ----------

export interface LeakItem {
  id: string;
  label: string;
}

/** LeakRadialSection (CI security DigitalFootprint). Centre node plus exactly 8 labels on a circle. */
export interface LeakRadialContent extends SectionHead {
  centerLabel: string;
  items: LeakItem[];
}

/** CostBarsSection (CI security Threatscape). Six rising bars; heights are illustrative, never shown as values. */
export interface CostBarsContent extends SectionHead {
  infoBox: string;
  bars: { label: string; value: number }[];
  highlight: { kicker: string; text: string };
  chartLabel: string;
}

/** CardCtaSection (CI shared/CardCTA). Copy and CTA left, visual right. */
export interface CardCtaContent extends SectionHead {
  cta: CtaContent;
  imageAlt: string;
}

/** SplitNoteSection (CI security CTAActivate). Copy left, visual right, no button. */
export interface SplitNoteContent extends SectionHead {
  imageAlt: string;
}

/** ClosingCtaSection (CI security CTAFinal). Visual left, title, copy and CTA right. */
export interface ClosingCtaContent {
  title: string;
  description: string;
  cta: CtaContent;
  imageAlt: string;
}

export interface FeatureRow {
  id: string;
  eyebrow: string;
  title: string;
  /** 2-4 paragraphs (RichText). Mark unreleased items "Coming soon:" in the text. */
  paragraphs: string[];
}

/** FeatureRowsSection (CI about/About). Alternating rows inside the green left rule. */
export interface FeatureRowsContent {
  rows: FeatureRow[];
}

// ---------- Pages ----------

export interface HomeContent {
  hero: HomeHeroContent;
  leaks: LeakRadialContent;
  whatItDoes: WhatItDoesContent;
  steps: StepsContent;
  afterReply?: AfterReplyContent;
  proof?: ProofContent;
  pricing: PricingContent;
  setup?: SetupContent;
  finalCta: FinalCtaContent;
}

export interface HowItWorksContent {
  hero: DarkHeroContent;
  steps: StepsContent;
  handles?: LeakRadialContent;
  costBars: CostBarsContent;
  why: CardCtaContent;
  phone: SplitNoteContent;
  closing: ClosingCtaContent;
}

export interface FeaturesContent {
  hero: PageHeroContent;
  whoFor: WhoForContent;
  rows: FeatureRowsContent;
  closing: CardCtaContent;
}

export interface OnboardingContent {
  hero: PageHeroContent;
  setup: SetupContent;
  steps: StepsContent;
  same: SplitNoteContent;
  closing: ClosingCtaContent;
}

/** Title and description per prerendered route. Key "" is home. */
export interface PageSeo {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}
