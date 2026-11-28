/**
 * Home page copy. PLACEHOLDER written by the foundation pass so the page compiles; the home-copy builder
 * rewrites it with the Calls Insight copy process (docs/website/copy-process.md) against
 * docs/website/product-facts.md. Owner: builder "content-home".
 */
import type { HomeContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "home" } as const;

export const homeContent: HomeContent = {
  hero: {
    eyebrow: "For property dealers on WhatsApp",
    title: "Buyers message at night. Your reply comes the next morning.",
    paragraphs: [
      "RightHand answers new buyers on your own WhatsApp number when you have not, and quotes only the demand you confirmed.",
      "Warm buyers come back to you with a short card, so you spend your time on deals.",
    ],
    cta: CTA,
  },
  leaks: {
    eyebrow: "Where buyers slip away",
    title: "The buyer did not vanish. The reply was late.",
    description: "A buyer asks three or four dealers about the same plot. The first clear reply usually wins the visit. These are the moments where that reply goes missing.",
    centerLabel: "Moments where a buyer is lost",
    items: [
      { id: "night", label: "Message at night, no reply" },
      { id: "site", label: "You are on site" },
      { id: "old-demand", label: "Old demand quoted" },
      { id: "sold", label: "Sold plot still offered" },
      { id: "many-dealers", label: "Buyer asks five dealers" },
      { id: "voice", label: "Voice note left waiting" },
      { id: "warm", label: "Warm buyer goes cold" },
      { id: "new-stock", label: "New stock, nobody told" },
    ],
  },
  whatItDoes: {
    eyebrow: "What RightHand does",
    title: "Your number replies, and you stay in charge of every price.",
    description: "RightHand works inside your WhatsApp Business number. It replies when you have not, checks with you before it quotes, and steps back when you write.",
    outcome: { title: "Replies when you have not", body: "By day it waits your reply delay first. At night it replies in about fifteen seconds, on your number." },
    repeat: {
      title: "Asks you before it quotes",
      body: "When a buyer asks about a unit you have not confirmed lately, you get one tap to confirm it.",
      chat: { assistant: "Buyer waiting: #12 still PKR 1.5 crore?", dealer: "Haan" },
    },
    compare: { title: "Remembers who asked", body: "When a unit comes back or its price drops, it tells you which past buyers asked for something similar.", artLabel: "Buyers matched to new stock" },
  },
  steps: {
    eyebrow: "How it works",
    title: "From the buyer's first message to your call",
    description: "Six steps, the same every time. You confirm the facts, RightHand handles the waiting.",
    defaultStep: 3,
    steps: [
      { title: "A buyer messages you", body: "A new buyer writes to your WhatsApp Business number, often late at night or while you are on site." },
      { title: "RightHand replies on your number", body: "If you have not replied within your delay, it answers and asks one question at a time: area, size, budget." },
      { title: "It asks you to confirm", body: "Not confirmed in the last 2 days? Your phone gets one tap: Haan, Rate badla or Bik gaya." },
      { title: "It quotes confirmed demand", body: "The buyer hears the demand you confirmed and when you confirmed it. Never a final price, never a guess." },
      { title: "Warm buyers come to you", body: "Bargaining, token or a call request sends you a short card, and the chat becomes yours." },
      { title: "Buyers meet new stock", body: "Type hot to see what buyers asked about. When stock changes, RightHand shows who asked for something similar." },
    ],
  },
  afterReply: {
    eyebrow: "After the first reply",
    title: "You get the buyers who are ready to talk.",
    description: "RightHand does the waiting and the asking. You get short, clear cards when a buyer needs you.",
    coach: { title: "A short card for every warm buyer", body: "Name, what they want, budget and visit day, so you can call back without scrolling." },
    practice: { body: "One tap confirms a unit. Your answer reaches every buyer waiting on it, with a 10-minute Undo." },
    benchmark: { title: "Type hot, see what buyers want", body: "The units buyers asked about most in the last 3 days, with demand and when you last confirmed." },
    measure: { title: "New stock meets old buyers", body: "When a unit returns or its price drops, you get a ready message to send to matching buyers yourself." },
  },
  proof: {
    eyebrow: "Only confirmed demand",
    title: "Every quote comes from your own confirmation.",
    cards: [
      { title: "Demand, with the time you confirmed it", body: "A price reaches a buyer only if you confirmed that unit in the last 2 days, and it is given as demand." },
      { title: "No confirmation, no figure", body: "If a unit is not confirmed, the buyer hears that it is being checked, and you get the one-tap ask." },
    ],
    band: "RightHand cannot invent an amount. Every figure in a reply must match a demand you confirmed, or the reply is not sent.",
  },
  pricing: {
    eyebrow: "Pricing",
    title: "One monthly price. WhatsApp and AI costs are ours.",
    description: "No lock-in, no share of your commission, no credit card. Best for dealers who get 60 or more WhatsApp inquiries a month.",
    plans: [
      {
        name: "Solo",
        price: "PKR 15,000",
        period: "/ month",
        line: "For a dealer who runs his own phone.",
        bullets: ["Replies to new buyers on your number", "One-tap confirm asks with 10-minute Undo", "Handoff cards and the hot list", "Staff check replies daily, 10:00 to 23:00"],
      },
      {
        name: "Office",
        price: "PKR 25,000",
        period: "/ month",
        line: "For an office where a munshi or family member also holds the phone.",
        bullets: ["Everything in Solo", "Register your munshi and staff phones", "Their taps count and are recorded", "Staff call your munshi first to clear open checks"],
      },
    ],
    band: {
      lines: ["First month PKR 5,000 on either plan.", "All Meta and AWS costs are paid by Varcaz. No credit card."],
      cta: CTA,
    },
  },
  setup: {
    eyebrow: "Getting started",
    title: "Connected on your phone, with our staff beside you.",
    bullets: [
      "Send us a WhatsApp and see RightHand on a short call.",
      "Connect from your WhatsApp Business app. No QR code, no new number.",
      "Your past chats come in, so old clients stay yours.",
      "Save RightHand's number and register your staff phones.",
    ],
    imageAlt: "Dealer setting up RightHand on his phone",
  },
  finalCta: {
    eyebrow: "Your next buyer is typing",
    title: "Let your number reply while you close the deal.",
    description: "Start on WhatsApp. First month PKR 5,000, no credit card, and every WhatsApp and AI cost is ours.",
    cta: CTA,
    imageAlt: "Dealer reading a buyer message on his phone",
  },
};
