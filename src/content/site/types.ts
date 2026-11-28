/**
 * Shapes for the public website copy. Strings may use light markup rendered by RichText:
 * **bold**, *italic* and `code`.
 */

export type FeatureStatus = "ready" | "soon";

export interface Feature {
  name: string;
  line: string;
}

export interface FeatureGroupContent {
  id: string;
  title: string;
  intro?: string;
  ready: Feature[];
  /** People-run parts of the service (not code), shown without a status chip. */
  service?: Feature[];
  soon: Feature[];
  links?: LinkItem[];
}

export interface LinkItem {
  label: string;
  to: string;
}

export interface Step {
  title: string;
  body?: string;
  bullets?: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TitledText {
  title: string;
  body: string;
}

/** A WhatsApp-style message. "in" = received in that chat (left), "out" = sent from that number (right). */
export interface ChatMessage {
  side: "in" | "out";
  text: string;
  time?: string;
  buttons?: string[];
}

export interface ChatMockContent {
  /** Whose chat this is, e.g. "Buyer chat on your number". */
  label: string;
  messages: ChatMessage[];
  caption?: string;
}

export interface ControlCardContent {
  lines: { text: string; buttons?: string[] }[];
  undo?: boolean;
  caption?: string;
}

export interface HeroContent {
  eyebrow?: string;
  title: string;
  titleLine?: string;
  sub: string;
  ctaLabel?: string;
  textLink?: LinkItem;
  trustLine?: string;
}

export interface SectionHeading {
  title: string;
  sub?: string;
}
