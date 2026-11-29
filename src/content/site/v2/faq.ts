/**
 * FAQ copy per page (builder copy:faq). Twelve real dealer objections from docs/website/product-facts.md
 * section 6, split per page so no question repeats across pages (home has six, written in home.ts). Each question is under 10 words in the
 * dealer's voice; each answer starts with a direct answer and runs 20-35 words. Reasoning: docs/website/copy/faq.md.
 * Banned words (product-facts section 8) are avoided: no "zero risk", "24/7", "final price", "templates".
 */
import { homeFaqCopy } from "./home";
import type { FaqSectionContent } from "./types";

const dataNote = {
  text: "How we handle buyer and business data:",
  links: [
    { label: "Privacy policy", to: "/privacy" },
    { label: "Delete your data", to: "/data-deletion" },
  ],
};

/** Home: the trust blockers a dealer settles before handing his number to anything (copy lives in home.ts). */
export const homeFaq: FaqSectionContent = homeFaqCopy;

/** How it works: what it does inside a live chat, and what it leaves to the dealer. */
export const howItWorksFaq: FaqSectionContent = {
  eyebrow: "Questions about the details",
  title: "What it does in your chats",
  description: "What happens when you reply yourself, which languages it speaks, and what it leaves to you.",
  items: [
    {
      q: "What if I reply to the buyer myself?",
      a: "Then it sends nothing. By day it waits 6 minutes for you to reply first (you can set 1 to 15). Any message you write makes that chat yours until 7 quiet days pass.",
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
