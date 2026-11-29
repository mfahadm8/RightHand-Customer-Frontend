/**
 * FAQ copy per page (builder copy:faq). Twelve real dealer objections from docs/website/product-facts.md
 * section 6, split four per page so no question repeats across pages. Each question is under 10 words in the
 * dealer's voice; each answer starts with a direct answer and runs 20-35 words. Reasoning: docs/website/copy/faq.md.
 * Banned words (product-facts section 8) are avoided: no "zero risk", "24/7", "final price", "templates".
 */
import type { FaqSectionContent } from "./types";

const dataNote = {
  text: "How we handle buyer and business data:",
  links: [
    { label: "Privacy policy", to: "/privacy" },
    { label: "Delete your data", to: "/data-deletion" },
  ],
};

/** Home: the trust blockers a dealer settles before handing his number to anything. */
export const homeFaq: FaqSectionContent = {
  eyebrow: "Before you connect your number",
  title: "What dealers ask before they start",
  description:
    "RightHand answers buyers on your own number, so these are the questions to settle first.",
  items: [
    {
      q: "Will it ever quote a rate I haven't confirmed?",
      a: "No. It only sends a demand you confirmed in the last 2 days, and never calls it final. Any other amount is blocked and the buyer hears you'll confirm. Wrong tap? 10-minute Undo.",
    },
    {
      q: "Can my number get banned?",
      a: "Your number only replies to people who messaged first. No broadcasts, no cold messages. Anything proactive comes from RightHand's own number, and only to you. Nobody can honestly promise no risk.",
    },
    {
      q: "Will buyers know it's a bot?",
      a: "Yes, if they ask. It introduces itself as your business's assistant and says plainly it is automated. It never claims to be human, and hands over when a buyer wants a person.",
    },
    {
      q: "What does it cost, and who pays WhatsApp?",
      a: "PKR 15,000 a month for a solo dealer, PKR 25,000 for an office, and the first month is PKR 5,000. Every Meta and AWS cost is ours, never billed to you.",
    },
  ],
  note: dataNote,
};

/** How it works: what it does inside a live chat, and what it leaves to the dealer. */
export const howItWorksFaq: FaqSectionContent = {
  eyebrow: "Questions about the details",
  title: "What it does in your chats",
  description: "What happens when you reply yourself, which languages it speaks, and what it leaves to you.",
  items: [
    {
      q: "What if I reply to the buyer myself?",
      a: "Then it sends nothing. By day it waits your reply delay first, 6 minutes unless you change it. Any message you write makes that chat yours until 7 quiet days pass.",
    },
    {
      q: "Does it reply in Urdu and Roman Urdu?",
      a: "Yes. It replies in the buyer's language: English, Roman Urdu or Urdu script. It copies your tone from your own typed replies, but never takes prices or facts from them.",
    },
    {
      q: "Will it post in my dealer groups?",
      a: "No. It only replies in one-to-one chats where a new buyer wrote first. It does not post in groups or on Status, and it never messages owners or co-brokers.",
    },
    {
      q: "Does it understand voice notes?",
      a: "Not yet, voice notes are coming soon. Today a buyer's voice note, photo or file without text comes straight to you, and you send stock changes by typing or forwarding them.",
    },
  ],
};

/** Onboarding: time, card, cancelling and data, the last questions before the first message. */
export const onboardingFaq: FaqSectionContent = {
  eyebrow: "Before setup",
  title: "What dealers ask about starting",
  description: "Time, payment, stopping and your data. Settle them here before you message us.",
  items: [
    {
      q: "How long does setup take?",
      a: "Connecting is a few taps on your phone: open our link, log in to Facebook, confirm. Then staff draft your stock from your chats, and nothing is quoted until you confirm it.",
    },
    {
      q: "Do I need a credit card?",
      a: "No. There is no credit card and no card on file. Your first month is PKR 5,000 on either plan, and payment is arranged with you at setup.",
    },
    {
      q: "Can I cancel any time?",
      a: "Yes. Switch RightHand off or disconnect whenever you like, and cancel with one WhatsApp message to us. There is no lock-in, and your number and chats stay yours.",
    },
    {
      q: "What happens to my chats and data?",
      a: "Your chats stay in your app. RightHand uses past chats to learn your stock, tone and old clients, and keeps what buyers asked for up to 60 days, for matching.",
    },
  ],
  note: dataNote,
};
