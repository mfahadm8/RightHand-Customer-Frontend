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
    title: "Every buyer gets an answer. Every demand gets your yes first.",
    description:
      "RightHand replies to new buyers on your own WhatsApp number when you haven't, checks stock with you in one tap, and hands you the buyer who is ready to talk.",
    details: "Ready for the Lahore pilot. Anything marked coming soon is planned and not built yet.",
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
        body: "Much of your stock is co-broked. Demands change, plots sell elsewhere, and old rates need closing fast.",
      },
    ],
  },
  rows: {
    rows: [
      {
        id: "answer",
        eyebrow: "Buyers get an answer",
        title: "New buyers get a reply on your number when you can't.",
        paragraphs: [
          "By day it waits your reply delay first: **6 minutes** by default, and you can set 1 to 15. If you reply in that time, it sends nothing. From 23:00 to 09:30 it replies in about 15 seconds.",
          "It asks one question at a time: area, size, budget, cash or instalments, timeline, visit day. It writes in your tone and in the buyer's language: English, Roman Urdu or Urdu.",
          "Old clients, saved contacts and staff phones stay yours, and it never answers them. Asked if it is a bot, it says plainly it is an automated assistant. A buyer who sends STOP is never messaged again.",
        ],
      },
      {
        id: "confirm",
        eyebrow: "Buyers hear only your demand",
        title: "No buyer hears a demand you didn't confirm.",
        paragraphs: [
          "A buyer asks about a unit you haven't confirmed in the last 2 days. Your phones get one ask: **Haan**, **Rate badla** or **Bik gaya**. The first tap wins, your munshi's tap counts, and there are at most 5 asks a day.",
          "One answer reaches every buyer waiting on that unit, in their own chat, as demand with when you confirmed it. Never as a final price. No tap in 20 minutes, and the buyer is told you will reply yourself.",
          "Change stock by text: type or forward `DHA 6 10 marla bik gaya`. Nothing changes until you tap **Theek hai**, and a wrong tap has a 10-minute Undo.",
          "*Coming soon:* stock updates by voice note. Today, type or forward.",
        ],
      },
      {
        id: "handoff",
        eyebrow: "You take the deal talk",
        title: "When a buyer is ready to deal, the chat comes to you.",
        paragraphs: [
          "Bargaining, token or bayana, a call request, a missed call, asking for the owner: the buyer is told you will reply personally, and your phones get a short card.",
          "The card gives the buyer's area, size, budget and visit day, so you pick up without scrolling back. Tap **Main sambhalta hoon** to take it, or **Bot continue** to hand it back.",
          "It never bargains and never answers payment, NOC, transfer, loan or legal questions. Voice notes, photos and files without text come straight to you too.",
          "Your number only replies to people who messaged first. No broadcasts and no cold messages go out from it.",
        ],
      },
      {
        id: "hotlist",
        eyebrow: "You know who to call",
        title: "See which plots buyers want, and which buyers to tell.",
        paragraphs: [
          "Type `hot` for up to 8 units buyers asked about most in the last 3 days, each with its demand, how many asked and when you last confirmed it. One tap confirms them all.",
          "Type `aaj` for your day: the hot list, buyers who wrote overnight, buyers waiting on you over 2 hours, and units going stale.",
          "Add a unit or lower its demand, and RightHand tells you how many past buyers asked for something similar. Type `buyers 12` for up to 5 of them, each with a ready message you send yourself.",
          "*Coming soon:* the hot list and your day arriving by themselves every morning.",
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
    imageAlt: "Dealer checking a RightHand card on his phone",
  },
};
