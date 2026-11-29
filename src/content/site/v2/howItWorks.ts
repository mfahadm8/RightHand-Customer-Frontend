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
    title: "What happens when a buyer writes at 11pm.",
    description:
      "A new buyer asks about your DHA plot while you sleep. RightHand answers on your number, checks the demand with you, and hands you the buyer once he is ready to talk deal.",
    cta: CTA,
  },
  steps: {
    eyebrow: "One buyer, start to finish",
    title: "Six steps from first message to warm buyer.",
    description:
      "In the order the buyer and you see them. Nothing is quoted to a buyer until you have confirmed it.",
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
        title: "Type hot for the list",
        body: "Type hot any time for the units buyers asked about most. Add a plot or lower a demand, and it names past buyers who fit, with a message for you to send.",
      },
    ],
  },
  costBars: {
    eyebrow: "What one slow reply costs",
    title: "Morning is too late for a night buyer.",
    description:
      "The buyer sent the same message to several dealers. The first one to answer with a real demand often gets the visit, and often the token.",
    infoBox: "By the time you reply at 9am, he may already be booking a visit with the dealer who answered at 11pm.",
    bars: [
      { label: "Buyer messages at 11pm", value: 18 },
      { label: "No reply till morning", value: 30 },
      { label: "Asks another dealer", value: 44 },
      { label: "Visits another plot", value: 60 },
      { label: "Pays token there", value: 78 },
      { label: "Same next week", value: 96 },
    ],
    highlight: { kicker: "Every busy week", text: "Token gone to the next dealer" },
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
