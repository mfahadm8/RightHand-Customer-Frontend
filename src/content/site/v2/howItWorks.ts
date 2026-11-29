/**
 * /how-it-works copy. Written by builder "content-how-it-works" following docs/website/copy-process.md,
 * checked line by line against docs/website/product-facts.md section 2. Reasoning per section:
 * docs/website/copy/how-it-works.md.
 *
 * The six steps follow the same order as the home journey animation scenes (seek frames 4, 12, 20, 28, 44, 52),
 * so the page can pass those frames as `stepVisuals` without re-ordering.
 * Page copy is English; Roman Urdu stays inside the visuals' chat mockups.
 */
import type { HowItWorksContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "howItWorks" } as const;

export const howItWorksContent: HowItWorksContent = {
  hero: {
    eyebrow: "How RightHand works",
    title: "Every buyer gets a reply. Every demand comes from you.",
    description:
      "RightHand replies on your WhatsApp number when you haven't, checks stock with you in one tap, and hands you the buyer when it is time to talk deal.",
    cta: CTA,
  },
  steps: {
    eyebrow: "One buyer, start to finish",
    title: "What happens when a buyer writes at 11pm",
    description:
      "Six steps, in the order the buyer and you see them. Nothing is quoted to a buyer until you have confirmed it.",
    defaultStep: 3,
    steps: [
      {
        title: "A buyer messages at night",
        body: "A buyer asks about your 10 marla in DHA Phase 6 at 11pm. At night RightHand replies in about 15 seconds. By day it gives you 6 minutes first.",
      },
      {
        title: "It replies on your number",
        body: "The reply comes from your own WhatsApp number, in your tone and the buyer's language. It asks area, size, budget and timeline, one question at a time.",
      },
      {
        title: "It asks you with one tap",
        body: "Demand not confirmed in the last 2 days? Your phone gets one question: same demand, new rate or sold. The first tap, yours or your munshi's, answers it.",
      },
      {
        title: "It quotes your confirmed demand",
        body: "The buyer hears your demand and when you confirmed it. It never calls a price final, and an amount you haven't confirmed cannot go out.",
      },
      {
        title: "It hands you the warm buyer",
        body: "Token, discount or a call request comes to you as a short card: name, area, size, budget, visit day. From there the chat is yours.",
      },
      {
        title: "Hot list and matched buyers",
        body: "Each morning, type hot for the units buyers asked about most. Add a plot or lower a demand, and it names past buyers who fit, with a message for you to send.",
      },
    ],
  },
  handles: {
    eyebrow: "What it takes off your phone",
    title: "Eight small jobs that keep a buyer waiting.",
    description:
      "None of them is hard on its own. Together they fill your phone at night, on site and on Sundays, and a buyer who waits asks the next dealer.",
    centerLabel: "RightHand on your WhatsApp number",
    items: [
      { id: "first-reply", label: "First reply at night" },
      { id: "questions", label: "Area, size and budget questions" },
      { id: "confirm", label: "Checking stock with you" },
      { id: "demand", label: "Quoting confirmed demand" },
      { id: "sold", label: "Telling buyers a plot is sold" },
      { id: "handoff", label: "Handing warm buyers to you" },
      { id: "hot", label: "Listing what buyers asked for" },
      { id: "match", label: "Matching new stock to buyers" },
    ],
  },
  costBars: {
    eyebrow: "What one slow reply costs",
    title: "One late reply can cost you the whole deal.",
    description:
      "The buyer sent the same message to several dealers. The first one to answer with a real demand gets the visit, and the visit gets the token.",
    infoBox: "The cost is not one missed message. It is the token paid at another dealer's office.",
    bars: [
      { label: "Buyer messages at 11pm", value: 18 },
      { label: "No reply till morning", value: 30 },
      { label: "Asks another dealer", value: 44 },
      { label: "Visits their plot", value: 60 },
      { label: "Pays token there", value: 78 },
      { label: "Same next week", value: 96 },
    ],
    highlight: { kicker: "Every busy week", text: "It happens again" },
    chartLabel: "Illustration, not data: a buyer who gets no reply moves step by step to another dealer.",
  },
  why: {
    eyebrow: "Why not a price list bot",
    title: "You can't quote a demand you haven't confirmed.",
    description:
      "Demand moves and plots sell. A bot reading an old list quotes yesterday's rate. RightHand quotes only what you confirmed in the last 2 days, and asks you for the rest.",
    cta: CTA,
    imageAlt: "Illustrative one-tap check on the dealer's phone: still the same demand, new rate, or sold",
  },
  phone: {
    eyebrow: "Rules it keeps on your number",
    title: "Your phone stays yours. These rules make sure of it.",
    description:
      "Once you write in a chat, it steps back. It never bargains or talks token. After 8 replies in a day, the buyer comes to you. Asked if it is a bot, it says yes.",
    imageAlt: "Illustrative list of the four rules RightHand keeps in every chat",
  },
  closing: {
    title: "Bring your WhatsApp. Keep your phone and your number.",
    description:
      "Message us on WhatsApp. We set RightHand up on your own number and stock. The first month is PKR 5,000, and there is no credit card.",
    cta: CTA,
    imageAlt: "Dealer reading a new buyer message on his own phone",
  },
};
