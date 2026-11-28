/**
 * /how-it-works copy. PLACEHOLDER from the foundation pass; rewritten by builder "content-how-it-works"
 * (docs/website/copy-process.md, docs/website/product-facts.md).
 */
import type { HowItWorksContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "howItWorks" } as const;

export const howItWorksContent: HowItWorksContent = {
  hero: {
    eyebrow: "How RightHand works",
    title: "From a buyer's message to your call, one step at a time.",
    description: "RightHand replies only when you have not, checks prices with you by one tap, and hands every deal back to you.",
    cta: CTA,
  },
  steps: {
    eyebrow: "The loop",
    title: "What happens after a buyer writes to you",
    description: "Each step waits for the one before it. Nothing is quoted until you have confirmed it.",
    defaultStep: 1,
    steps: [
      { title: "You get the first chance", body: "By day RightHand waits your reply delay, 6 minutes by default. If you write, it sends nothing." },
      { title: "It replies on your number", body: "At night it replies in about fifteen seconds. Several quick messages get one reply, in the buyer's language." },
      { title: "It checks with you", body: "Unit not confirmed in the last 2 days? Every registered phone gets one tap. The first tap wins." },
      { title: "It quotes your demand", body: "The buyer hears the confirmed demand and when it was confirmed. Bargaining is never done for you." },
      { title: "It hands the buyer over", body: "Token, discount, a call request or anger sends you a short card, and the chat becomes yours." },
    ],
  },
  handles: {
    eyebrow: "What it handles",
    title: "The small jobs that keep a buyer waiting.",
    description: "None of these is hard. Together they eat your day and lose buyers who would not wait.",
    centerLabel: "Jobs RightHand takes off your phone",
    items: [
      { id: "first-reply", label: "First reply to new buyers" },
      { id: "questions", label: "Area, size and budget questions" },
      { id: "confirm", label: "Checking a unit is still available" },
      { id: "demand", label: "Quoting confirmed demand" },
      { id: "sold", label: "Telling buyers a plot is sold" },
      { id: "handoff", label: "Handing warm buyers to you" },
      { id: "hot", label: "Listing what buyers asked about" },
      { id: "match", label: "Finding buyers for new stock" },
    ],
  },
  costBars: {
    eyebrow: "The cost of a slow reply",
    title: "One late reply can cost you the whole deal.",
    description: "The buyer asked three dealers. The one who answered first gets the visit, and the visit gets the token.",
    infoBox: "The cost is not one missed message. It is the deal the buyer closed somewhere else.",
    bars: [
      { label: "Buyer messages", value: 18 },
      { label: "No reply for an hour", value: 30 },
      { label: "Asks another dealer", value: 44 },
      { label: "Visits their plot", value: 60 },
      { label: "Pays token there", value: 78 },
      { label: "Same next week", value: 96 },
    ],
    highlight: { kicker: "Every week you are busy", text: "Again and again" },
    chartLabel: "Illustration: a buyer who gets no reply moves step by step to another dealer.",
  },
  why: {
    eyebrow: "Why not a price list bot",
    title: "A stale price list costs you more than silence.",
    description: "Demand changes and plots sell. RightHand quotes only what you confirmed in the last 2 days, and asks you for the rest.",
    cta: CTA,
    imageAlt: "Dealer confirming a unit on his phone",
  },
  phone: {
    eyebrow: "Your phone stays yours",
    title: "Same number, same app, every chat in front of you.",
    description: "You keep the WhatsApp Business app and see every message. Old clients and saved contacts are never answered by RightHand.",
    imageAlt: "Dealer holding his own phone",
  },
  closing: {
    title: "Try it on your own number for PKR 5,000.",
    description: "Start on WhatsApp. We show you RightHand on a short call and help you connect it.",
    cta: CTA,
    imageAlt: "Dealer smiling at a new buyer message",
  },
};
