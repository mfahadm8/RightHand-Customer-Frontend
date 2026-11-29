/**
 * Home page copy, written with the Calls Insight process (docs/website/copy-process.md) against the truth sheet
 * docs/website/product-facts.md. Per-section reasoning, limits and audit: docs/website/copy/home.md.
 * Owner: builder "content-home".
 *
 * Section order follows Home.tsx: hero, leaks, whatItDoes, steps, afterReply, proof, pricing, setup, (FAQ), final.
 * Headings read top to bottom tell the story spine: late reply loses the buyer, your number replies, you confirm,
 * you call only warm buyers, every quote matches your demand, one price, connect on your phone, start.
 * Roman Urdu appears only in the chat mockup line (whatItDoes.repeat.chat). No em dash, sentence case.
 */
import type { FaqSectionContent, HomeContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "home" } as const;

export const homeContent: HomeContent = {
  hero: {
    eyebrow: "For property dealers on WhatsApp",
    title: "The 11pm buyer gets a reply. The demand is one you confirmed.",
    paragraphs: [
      "RightHand answers new buyers on your own WhatsApp number when you haven't. Before it quotes, it checks the demand with you in one tap.",
      "So you call only the warm buyers, and every rate they heard is one you stand behind.",
    ],
    cta: CTA,
  },
  leaks: {
    eyebrow: "Where buyers slip away",
    title: "One late reply can cost you the buyer.",
    description:
      "A reply at 9am to an 11pm message. A rate from last week. A plot that sold on Tuesday. The buyer asked other dealers about the same plot, and the first clear answer often gets the visit.",
    centerLabel: "Moments a buyer is lost",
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
      "RightHand works inside your WhatsApp Business app, on your number. It replies when you haven't, asks you before it quotes, and steps back the moment you write.",
    outcome: {
      title: "Replies when you haven't",
      body: "By day it waits your reply delay first, 6 minutes unless you change it. At night it replies in about 15 seconds.",
    },
    repeat: {
      title: "Asks you before it quotes",
      body: "When a buyer asks about a unit you haven't confirmed in 2 days, you get a one-tap check before any figure goes out.",
      chat: { assistant: "Buyer waiting: #12 DHA Phase 6, 10 marla still PKR 1.5 crore?", dealer: "Haan" },
    },
    compare: {
      title: "Remembers who asked",
      body: "When a unit comes back or its demand drops, it shows you which past buyers asked for something similar.",
      artLabel: "Past buyers matched to new stock",
    },
  },
  steps: {
    eyebrow: "From first message to your call",
    title: "What happens when a buyer messages you",
    description: "The same six steps for every new buyer. You confirm the facts. RightHand does the waiting and the asking.",
    defaultStep: 3,
    steps: [
      {
        title: "A buyer messages",
        body: "A new buyer writes to your WhatsApp Business number, often at night, on a Sunday or while you're on site.",
      },
      {
        title: "Your number replies",
        body: "If you haven't answered within your reply delay, it replies in the buyer's language and asks one question at a time.",
      },
      {
        title: "You confirm in one tap",
        body: "Not confirmed in the last 2 days? Every registered phone gets a check, and the first tap answers it.",
      },
      {
        title: "The buyer hears your demand",
        body: "The buyer gets the demand you confirmed, given as demand and never called final. Your one tap answers every buyer waiting on that unit.",
      },
      {
        title: "Warm buyers come to you",
        body: "Bargaining, token talk or a call request sends you a short card, and the chat becomes yours.",
      },
      {
        title: "Old buyers meet new stock",
        body: "Type hot to see what buyers asked for most. When a demand drops, see who asked for something similar.",
      },
    ],
  },
  afterReply: {
    eyebrow: "After the first reply",
    title: "Now you only call the buyers who are ready.",
    description:
      "RightHand does the waiting and the asking. You get a short card when a buyer needs you, and a list of what buyers want when you ask.",
    coach: {
      title: "A short card for every warm buyer",
      body: "Name, area, size, budget and visit day in one line, so you call back without scrolling the chat.",
    },
    practice: {
      body: "One tap confirms a unit for every buyer waiting on it. Tapped the wrong one? Undo within 10 minutes.",
    },
    benchmark: {
      title: "Type hot, see what buyers want",
      body: "Up to 8 units buyers asked about most in the last 3 days, each with its demand and last confirmation.",
    },
    measure: {
      title: "New stock meets old buyers",
      body: "When a unit is added or its demand drops, you get a ready message to send matching buyers yourself.",
    },
  },
  proof: {
    eyebrow: "Proof in every quote",
    title: "A quote has to match your demand.",
    cards: [
      {
        title: "Every figure comes from your tap",
        body: "A figure reaches a buyer only if you confirmed that unit in the last 2 days. It is given as demand, valid until token, and never called final.",
      },
      {
        title: "No confirmation means no figure",
        body: "If a unit isn't confirmed, the buyer hears you're checking and the answer will come in this chat. If nobody taps in 20 minutes, the chat comes to you.",
      },
    ],
    band: "Every amount in a reply must match a demand you confirmed. If it doesn't, the figure never goes out: the buyer hears you'll confirm, and you're told.",
  },
  pricing: {
    eyebrow: "What it costs",
    title: "One monthly price. Every WhatsApp cost is ours.",
    description:
      "No lock-in, no share of your commission, no credit card. It fits best if you get 60 or more WhatsApp inquiries a month.",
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
        line: "For an office where a munshi or family member also holds the phone.",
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
      cta: CTA,
    },
  },
  setup: {
    eyebrow: "How you get started",
    title: "Connected from your phone. No QR code, no new number.",
    bullets: [
      "Start on WhatsApp and see RightHand on a short call.",
      "Tap the Connect WhatsApp link in your Business app, log in to Facebook and confirm.",
      "Your past chats come in, so your old clients stay yours.",
      "Save RightHand's number and register your munshi's phone.",
    ],
    imageAlt: "Person reading WhatsApp messages on a phone",
  },
  finalCta: {
    eyebrow: "One WhatsApp to start",
    title: "Keep your number. Let it answer the 11pm buyer.",
    description:
      "Send us a WhatsApp. We show you RightHand on a short call, then connect it on your phone. First month PKR 5,000, no credit card, and every WhatsApp cost is ours.",
    cta: CTA,
    imageAlt: "Person smiling at a message on a phone",
  },
};

/**
 * Proposed home FAQ (10 real objections from product-facts.md section 6, answers 20-35 words, direct answer first).
 * Not wired: Home.tsx renders `homeFaq` from faq.ts (owned by content-faq-seo). The integrator either points
 * faq.ts `homeFaq` at this object or merges the items there. Answers avoid repeating the pricing band.
 */
export const homeFaqCopy: FaqSectionContent = {
  eyebrow: "Before you connect your number",
  title: "What dealers ask before they start",
  description: "RightHand speaks for your business on your own number. These are the questions to settle first.",
  items: [
    {
      q: "Will it ever quote a rate I haven't confirmed?",
      a: "No. It can only send an amount you confirmed in the last 2 days. Anything else is blocked, and the buyer hears you'll confirm. A wrong tap has a 10-minute Undo.",
    },
    {
      q: "Do I keep my number and phone app?",
      a: "Yes. Same number, same WhatsApp Business app, and you see every message. If you're on regular WhatsApp, you move to the Business app on the same number.",
    },
    {
      q: "Will it message my old clients?",
      a: "No. It only answers new contacts. Anyone you've chatted with before, your saved contacts and your staff phones stay yours for good.",
    },
    {
      q: "What if I reply to the buyer myself?",
      a: "Then it sends nothing. Any message you write makes that chat yours until it has been quiet for 7 days or you hand it back.",
    },
    {
      q: "I'm busy. Who taps the checks?",
      a: "Your munshi can, from any registered phone, and the first tap counts. If nobody taps in 20 minutes, the buyer is told you'll reply yourself, and the chat becomes yours.",
    },
    {
      q: "Will buyers know it's automated?",
      a: "Yes, if they ask. It says plainly that it is your business's automated assistant, and hands the chat to you the moment a buyer wants a person.",
    },
    {
      q: "Does it bargain or take token money?",
      a: "Never. Bargaining, token, payment, NOC, transfer and legal questions come straight to you with a short card, and the chat becomes yours.",
    },
    {
      q: "Can my number get banned?",
      a: "Your number only replies to people who messaged first. There are no broadcasts or cold messages. We watch its health with Meta, but nobody can honestly promise no risk.",
    },
    {
      q: "Does it understand voice notes?",
      a: "Not yet, that is coming soon. Today a buyer's voice note comes straight to you, and you send stock changes by typing or forwarding them.",
    },
    {
      q: "Can I stop any time?",
      a: "Yes. Switch it off or disconnect whenever you like, or cancel with one WhatsApp message to us. There is no lock-in and no card on file.",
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
