/**
 * /features copy. PLACEHOLDER from the foundation pass; rewritten by builder "content-features"
 * (docs/website/copy-process.md, docs/website/product-facts.md). Row ids are referenced by the page's
 * visual map (src/pages/site/Features.tsx): answer, confirm, handoff, hotlist.
 */
import type { FeaturesContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "features" } as const;

export const featuresContent: FeaturesContent = {
  hero: {
    eyebrow: "Features",
    title: "Everything RightHand does on your number today.",
    description: "Replies, one-tap checks, handoff cards, the hot list and buyer matching. Ready for the Lahore pilot.",
    details: "Items marked coming soon are planned and not built yet.",
    cta: CTA,
  },
  whoFor: {
    eyebrow: "Who it is for",
    title: "Dealers who get more buyers than they can answer.",
    description: "Best for dealers who get 60 or more WhatsApp inquiries a month and post the same stock as other dealers.",
    cards: [
      { icon: "personal", title: "A dealer on his own phone", body: "You run the office from one phone and lose buyers while you are on site or asleep." },
      { icon: "guidance", title: "An office with a munshi", body: "Your munshi or family member holds a phone too. Their taps count and are recorded." },
      { icon: "coverage", title: "Dealers with co-broked stock", body: "Much of your stock belongs to other dealers, so the demand changes often and needs checking." },
    ],
  },
  rows: {
    rows: [
      {
        id: "answer",
        eyebrow: "Answering buyers",
        title: "Replies on your number when you have not.",
        paragraphs: [
          "By day it waits your reply delay, 6 minutes by default. At night it replies in about fifteen seconds.",
          "It asks one question at a time and says it is an automated assistant when asked.",
        ],
      },
      {
        id: "confirm",
        eyebrow: "Confirming stock",
        title: "One tap keeps every demand current.",
        paragraphs: ["Haan, Rate badla or Bik gaya. One answer reaches every buyer waiting on that unit, with a 10-minute Undo."],
      },
      {
        id: "handoff",
        eyebrow: "Handing over",
        title: "Warm buyers come to you with a short card.",
        paragraphs: ["Bargaining, token, a call request or a missed call sends you a card, and the chat becomes yours."],
      },
      {
        id: "hotlist",
        eyebrow: "Hot list and matching",
        title: "See what buyers asked for, and who to tell.",
        paragraphs: [
          "Type `hot` for the units buyers asked about most in the last 3 days.",
          "*Coming soon:* the hot list arriving by itself every morning.",
        ],
      },
    ],
  },
  closing: {
    eyebrow: "See it on your number",
    title: "Start with one month for PKR 5,000.",
    description: "Send us a WhatsApp. We show you RightHand on a short call and help you connect it on your phone.",
    cta: CTA,
    imageAlt: "Dealer checking RightHand on his phone",
  },
};
