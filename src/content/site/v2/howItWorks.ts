/**
 * /how-it-works copy. Written by builder "content-how-it-works" following docs/website/copy-process.md,
 * checked line by line against docs/website/product-facts.md section 2. Reasoning per section:
 * docs/website/copy/how-it-works.md.
 *
 * Steps 1-5 follow the journey animation beats (RightHandHeroAnimation seeks 12, 20, 28, 44, 52), step 6 is buyer
 * matching; HowItWorks.tsx passes those frames as `stepVisuals` in this order. Step bodies stay at 12-20 words.
 * Night story (product-facts 2.2, 2.3): a night price goes out only if the unit was confirmed in the last 2 days;
 * otherwise the buyer hears the dealer is checking and the dealer gets one tap. Nothing here says "while you sleep".
 * Page copy is English; Roman Urdu stays inside the visuals' chat mockups.
 */
import type { HowItWorksContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "howItWorks" } as const;

export const howItWorksContent: HowItWorksContent = {
  hero: {
    eyebrow: "How RightHand works",
    title: "What happens when a buyer writes at 11pm.",
    description:
      "A new buyer asks about your DHA plot at 11pm. RightHand answers on your number, checks the demand with you, and hands you the buyer when he is ready to deal.",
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
        title: "It replies on your number",
        body: "At night it replies in about 15 seconds, in your tone. By day it waits 6 minutes for you first.",
      },
      {
        title: "It asks you with one tap",
        body: "Demand not confirmed in 2 days? The buyer hears you're checking, and your phone gets one tap.",
      },
      {
        title: "It quotes your confirmed demand",
        body: "The buyer hears your demand and when you confirmed it. An amount you haven't confirmed cannot go out.",
      },
      {
        title: "It hands you the warm buyer",
        body: "Token, bargaining or a call request comes to you as a short card. Then the chat is yours.",
      },
      {
        title: "Type hot for the list",
        body: "Type hot any time. See the units buyers asked about most, with demand and last confirmed.",
      },
      {
        title: "It finds buyers for new stock",
        body: "Add a plot or lower a demand. It names past buyers who fit, with a message you send.",
      },
    ],
  },
  costBars: {
    eyebrow: "What one slow reply costs",
    title: "Morning is too late for a night buyer.",
    description:
      "He sent the same message to several dealers. Whoever answers first with a real demand is in the running.",
    infoBox: "Reply at 9am, and he may already be planning a visit with the dealer who answered at 11pm.",
    // Equal steps on purpose: a story in six steps, not a measurement. Values are never shown.
    bars: [
      { label: "Buyer messages at 11pm", value: 16 },
      { label: "No reply till morning", value: 32 },
      { label: "Asks another dealer", value: 48 },
      { label: "Visits another plot", value: 64 },
      { label: "Pays token there", value: 80 },
      { label: "Next buyer, same story", value: 96 },
    ],
    highlight: { kicker: "Without a reply", text: "A night buyer, gone by morning" },
    chartLabel: "Illustration, not data: the steps a buyer takes when nobody replies.",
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
    title: "Let your own number answer at 11pm.",
    description:
      "Send us one WhatsApp. Our staff reply, answer your questions and help you connect on your phone. First month PKR 5,000, no credit card.",
    cta: CTA,
    imageAlt: "Illustrative: connecting RightHand on your own phone with the WhatsApp Business app",
  },
};
