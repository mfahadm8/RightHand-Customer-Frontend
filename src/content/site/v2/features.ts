/**
 * /features copy. Written by builder "copy:features" from docs/website/copy-process.md and
 * docs/website/product-facts.md (section 2 only; unbuilt items say "Coming soon:"). Reasoning per
 * section: docs/website/copy/features.md. Rows are grouped by dealer outcome, and their ids are
 * referenced by the page's visual map (src/pages/site/Features.tsx): answer, confirm, handoff, hotlist.
 * Row paragraphs render through RichText (**bold**, *italic*, `code`); other fields are plain text.
 */
import type { FeaturesContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "features" } as const;

export const featuresContent: FeaturesContent = {
  hero: {
    eyebrow: "What RightHand does on your number",
    title: "Buyers get answers. You get the warm ones.",
    description:
      "One-tap stock checks, handoff cards and a hot list, all on your own WhatsApp number. Here is what each one does.",
    cta: CTA,
  },
  whoFor: {
    eyebrow: "Who it is for",
    title: "Built for dealers with more buyers than hours.",
    description:
      "Best fit if you get 60 or more WhatsApp inquiries a month, and other dealers post the same plots you do.",
    cards: [
      {
        icon: "personal",
        title: "A dealer on his own phone",
        body: "You run the office from one phone. Buyers write while you are on site, at a visit or asleep.",
      },
      {
        icon: "guidance",
        title: "An office with a munshi",
        body: "Your munshi or a family member holds a registered phone. Their taps count, and each one is recorded.",
      },
      {
        icon: "coverage",
        title: "Stock that moves every week",
        body: "Much of your stock is co-broked. Demands change, plots sell elsewhere, and old rates need updating fast.",
      },
    ],
  },
  rows: {
    rows: [
      {
        id: "answer",
        eyebrow: "Buyers get an answer",
        title: "Every new buyer gets a reply on your number.",
        paragraphs: [
          "By day it waits **6 minutes** for you to reply first (you can set 1 to 15). At night it replies in about 15 seconds, one question at a time, in your tone.",
          "Old clients, saved contacts and staff phones stay yours: it never answers them. Asked if it is a bot, it says plainly it is an automated assistant.",
        ],
      },
      {
        id: "confirm",
        eyebrow: "Buyers hear only your demand",
        title: "No buyer hears a demand you didn't confirm.",
        paragraphs: [
          "Not confirmed in 2 days? Your phone (or your munshi's) gets one ask: **Haan**, **Rate badla** or **Bik gaya**. The first tap, yours or your munshi's, reaches every buyer waiting on that unit.",
          "If nobody taps in 20 minutes, the buyer is told you will reply yourself. To change stock, type `DHA 6 10 marla bik gaya` and tap **Theek hai**.",
          "*Coming soon:* stock updates by voice note.",
        ],
      },
      {
        id: "handoff",
        eyebrow: "You take the deal talk",
        title: "Ready to deal? The chat comes to you.",
        paragraphs: [
          "Bargaining, token, a call request or asking for the owner: the buyer is told you will reply personally, and your phones get a short card with area, size, budget and visit day.",
          "It never bargains and never answers payment, NOC or transfer questions. Voice notes and photos without text come straight to you.",
        ],
      },
      {
        id: "hotlist",
        eyebrow: "You know who to call",
        title: "See which plots buyers want, and who to tell.",
        paragraphs: [
          "Type `hot` for the units buyers asked about most in the last 3 days, with demand, how many buyers asked, and when you last confirmed. One tap confirms them all.",
          "Add a plot or lower a demand, and type `buyers 12` for up to 5 past buyers who fit, each with a ready message you send yourself.",
          "*Coming soon:* the hot list arriving by itself every morning.",
        ],
      },
    ],
  },
  closing: {
    eyebrow: "See it on your own number",
    title: "Start your first month for PKR 5,000.",
    description:
      "Send us a WhatsApp and we help you connect on your phone. No QR code, no credit card. Then PKR 15,000 a month, or 25,000 for an office. All WhatsApp and server costs are ours.",
    cta: CTA,
    imageAlt: "Illustrative: a buyer on your WhatsApp number gets your demand, confirmed at 11:42 pm",
  },
};
