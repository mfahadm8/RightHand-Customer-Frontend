/**
 * Home page copy, written with the Calls Insight process (docs/website/copy-process.md) against the truth sheet
 * docs/website/product-facts.md. Per-section reasoning, limits and audit: docs/website/copy/home.md.
 * Owner: builder "content-home".
 *
 * Rendered order (Home.tsx, QA round 2): hero, leaks, whatItDoes, proof, steps, pricing, (FAQ), final. Headings read
 * top to bottom tell the story spine: late reply loses the buyer, your number replies, a quote has to match your
 * demand (proof before pricing), you call only warm buyers, two plans, start. The pricing band has no CTA on home:
 * finalCta (#partner) is the single closing CTA. The night story stays true to the product: a night price goes out
 * only if the unit was confirmed in the last 2 days or the dealer taps in time (product-facts 2.2, 2.3).
 * Roman Urdu appears only in the chat mockup line (whatItDoes.repeat.chat). No em dash, sentence case.
 */
import type { FaqSectionContent, HomeContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "home" } as const;

export const homeContent: HomeContent = {
  hero: {
    eyebrow: "For property dealers on WhatsApp",
    title: "The 11pm buyer gets a reply. Only your confirmed demand goes out.",
    paragraphs: [
      "RightHand answers new buyers on your own WhatsApp number when you're busy. If you confirmed the demand in the last 2 days, he gets it. If not, he hears you're checking, and you get one tap.",
    ],
    cta: CTA,
    note: "First month PKR 5,000 · No credit card · Same number, WhatsApp Business app",
  },
  leaks: {
    eyebrow: "Where buyers slip away",
    title: "One late reply can cost you the buyer.",
    description:
      "A reply at 9am to an 11pm message. A rate from last week. A plot that sold on Tuesday. The buyer asked other dealers about the same plot too. Whoever answers first with a real demand is in the running.",
    centerLabel: "Your WhatsApp number",
    items: [
      { id: "night", label: "Message at 11pm" },
      { id: "site", label: "You're on site" },
      { id: "old-rate", label: "Old rate quoted" },
      { id: "sold", label: "Sold plot offered" },
      { id: "many-dealers", label: "Five dealers, same plot" },
      { id: "sunday", label: "Sunday, no reply" },
      { id: "warm", label: "Warm buyer forgotten" },
      { id: "price-drop", label: "Demand drops, nobody told" },
    ],
  },
  whatItDoes: {
    eyebrow: "How RightHand answers a buyer",
    title: "It replies on your number. You decide every price.",
    description:
      "RightHand works inside your WhatsApp Business app, on your number. It replies when you're busy, asks you before it quotes, and steps back the moment you write.",
    outcome: {
      title: "Replies when you're busy",
      body: "By day it waits 6 minutes for you to reply first (you can set 1 to 15). At night it replies in about 15 seconds.",
    },
    repeat: {
      title: "Asks you before it quotes",
      body: "A unit not confirmed in 2 days gets a one-tap check on your phone first. No tap, no figure: the buyer hears you're confirming.",
      chat: { assistant: "Still PKR 1.5 crore? #12 DHA 6, 10 marla", dealer: "Haan" },
    },
    compare: {
      title: "Remembers who asked",
      body: "When a unit comes back or its demand drops, it shows you which past buyers asked for something similar.",
      artLabel: "Past buyers matched to new stock",
    },
  },
  proof: {
    eyebrow: "Proof before a quote",
    title: "A quote has to match your demand.",
    cards: [
      {
        title: "A wrong amount never goes out",
        body: "Every amount in a reply is checked against the demand you confirmed. If it doesn't match, it is not sent, and you're told.",
      },
      {
        title: "Every quote says when you confirmed it",
        body: "Confirmed in the last 2 days? The buyer gets the demand and the time. If not, he hears you're checking. No figure.",
      },
    ],
    band: "RightHand never sends an amount you haven't confirmed in the last 2 days. If you don't tap in 20 minutes, the buyer is told you'll reply yourself, and the chat comes to you.",
  },
  steps: {
    eyebrow: "After the first reply",
    title: "Now you only call the buyers who are ready.",
    description: "You confirm the facts in one tap. RightHand does the waiting and the asking, then hands you the buyer.",
    defaultStep: 1,
    steps: [
      {
        title: "You confirm in one tap",
        body: "Not confirmed in 2 days? Every registered phone gets a check. The first tap counts, with Undo for 10 minutes.",
      },
      {
        title: "Warm buyers come to you",
        body: "Bargaining, token talk or a call request sends you a short card. The chat becomes yours.",
      },
      {
        title: "Type hot, see what buyers want",
        body: "See the units buyers asked about most, with demand and when you last confirmed.",
      },
      {
        title: "Old buyers meet new stock",
        body: "A unit comes back or its demand drops? See who asked for something similar, with a ready message.",
      },
    ],
  },
  pricing: {
    eyebrow: "What it costs",
    title: "Two plans. Every WhatsApp cost is ours.",
    description:
      "No lock-in, no share of your commission, no credit card. It fits best if you get 60 or more WhatsApp inquiries a month. Now taking pilot dealers in Lahore.",
    plans: [
      {
        name: "Solo",
        price: "PKR 15,000",
        period: "/ month",
        line: "For a dealer who runs his own phone.",
        bullets: [
          "Replies to new buyers on your number",
          "One-tap checks, handoff cards and the hot list",
          "Our staff check replies daily, 10:00 to 23:00",
        ],
      },
      {
        name: "Office",
        price: "PKR 25,000",
        period: "/ month",
        line: "For an office where a munshi also taps.",
        bullets: [
          "Everything in Solo",
          "Munshi and staff phones registered, their taps count",
          "Our staff call your munshi first to clear open checks",
        ],
      },
    ],
    band: {
      lines: [
        "First month PKR 5,000 on either plan. No credit card.",
        "Every month we show you named buyers and rupees from your own chats. If it's under 3x your fee for 2 months, we call to fix it, or we stop billing.",
      ],
    },
  },
  finalCta: {
    eyebrow: "One WhatsApp to start",
    title: "Keep your number. Answer the 11pm buyer.",
    description:
      "Send us a WhatsApp. Our staff reply, answer your questions and help you connect from your WhatsApp Business app: no QR code, no new number, and your old clients stay yours. First month PKR 5,000, no credit card.",
    cta: CTA,
    imageAlt: "Illustrative: RightHand answering a new buyer on your WhatsApp number",
  },
};

/**
 * Home FAQ (wired through faq.ts `homeFaq`). The trust blockers a dealer settles before handing over his number,
 * answers 20-35 words, direct answer first. No pricing question (the pricing section sits just above), and no
 * question repeated on another page ("reply myself" is on /how-it-works, "cancel" on /onboarding).
 */
export const homeFaqCopy: FaqSectionContent = {
  eyebrow: "Before you connect your number",
  title: "What dealers ask before they start",
  description: "RightHand speaks for your business on your own number. These are the questions to settle first.",
  items: [
    {
      q: "Do I keep my number and phone app?",
      a: "Yes. Same number, the WhatsApp Business app, and you see every message. If you're on regular WhatsApp, you move to the Business app on the same number.",
    },
    {
      q: "Can my number get banned?",
      a: "Your number only replies to people who messaged first. No broadcasts, no cold messages. Anything proactive comes from RightHand's own number, and only to you. Nobody can honestly promise no risk.",
    },
    {
      q: "Will it message my old clients?",
      a: "No. It only answers new contacts. Anyone you've chatted with before, your saved contacts and your staff phones stay yours for good.",
    },
    {
      q: "Will it ever quote a rate I haven't confirmed?",
      a: "No. It only sends a demand you confirmed in the last 2 days, and never calls it final. Any other amount is blocked and the buyer hears you'll confirm. Wrong tap? 10-minute Undo.",
    },
    {
      q: "I'm busy. Who taps the checks?",
      a: "Your munshi can, from any registered phone, and the first tap counts. If nobody taps in 20 minutes, the buyer is told you'll reply yourself, and the chat becomes yours.",
    },
    {
      q: "Will buyers know it's automated?",
      a: "It introduces itself as your business's assistant, and if a buyer asks, it says plainly it is automated. It never claims to be human, and hands over when a buyer wants a person.",
    },
  ],
  note: {
    text: "How we handle buyer and business data:",
    links: [
      { label: "Privacy policy", to: "/privacy" },
      { label: "Delete your data", to: "/data-deletion" },
    ],
  },
};
