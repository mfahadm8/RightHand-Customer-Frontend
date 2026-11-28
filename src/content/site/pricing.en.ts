import type { CtaContext } from "@/config/site";

/** Pricing block (spec 5.1): #pricing on home, repeated on /onboarding. */

export interface Plan {
  name: string;
  badge?: string;
  price: string;
  period: string;
  line: string;
  bullets: string[];
  context: CtaContext;
}

/** The one wording of the 3x promise (rule 0.6), used everywhere. */
export const PROMISE =
  "Every month we show you named buyers and rupees from your own chats. If it's under 3x your fee for 2 months, we call to fix it, or we stop billing.";

export const pricing = {
  title: "Simple monthly price. Every WhatsApp and AI cost included.",
  sub: "No lock-in. No share of your commission. Best for dealers who get 60+ WhatsApp inquiries a month.",
  plans: [
    {
      name: "Solo dealer",
      price: "PKR 15,000",
      period: "/ month",
      line: "For a dealer who runs his own phone.",
      bullets: [
        "Replies to new buyers on your own WhatsApp Business number",
        "One-tap price checks with 10-minute Undo",
        "Ask RightHand's WhatsApp number about your stock and chats",
        "Past buyers matched when a unit comes back or its price drops",
        "In-person setup in Lahore, and staff checking replies daily (10:00-23:00)",
      ],
      context: "planSolo",
    },
    {
      name: "Office (2-5 people)",
      badge: "For offices",
      price: "PKR 25,000",
      period: "/ month",
      line: "For an office where a munshi or family member also holds the phone.",
      bullets: [
        "Everything in Solo",
        "Register the phones of your munshi and staff; their taps count and are recorded",
        "Our staff call your munshi first to clear open price checks",
        "Munshi-specific routing and wording: Coming soon",
      ],
      context: "planOffice",
    },
  ] as Plan[],
  strip: [
    "First month PKR 5,000 on either plan",
    "All WhatsApp & AI costs are ours, never billed to you",
    "No lock-in · cancel with one WhatsApp message",
  ],
  promise: {
    title: "The 3x promise",
    body: PROMISE,
    howWeCount:
      "How we count: a buyer counts as rescued only if you had been silent longer than you usually are (or it was night) and the buyer reached a visit or a warm handoff to you. Commission counts only when you confirm it. During the pilot our staff prepare this report and send it to you on WhatsApp.",
    /** Change to "Pay by JazzCash or Easypaisa" once those rails are confirmed live. */
    payment: "Payment method is arranged at your setup visit.",
  },
};
