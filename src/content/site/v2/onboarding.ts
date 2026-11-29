/**
 * /onboarding copy (builder "content-onboarding"). Written with docs/website/copy-process.md against
 * docs/website/product-facts.md sections 2.12, 4, 5 and 6. Reasoning per section: docs/website/copy/onboarding.md.
 *
 * Lead message: connect on the phone (spec 0008, built). The in-person visit is not promised anywhere here,
 * pending Fahad's decision (build contract, open decision 4).
 *
 * One CTA per view: the hero and the closing block carry "Start on WhatsApp"; the pricing band (homeContent.pricing,
 * re-contexted to "onboarding" in Onboarding.tsx) carries its own. Setup and steps have no button because they sit in the views between those.
 */
import type { OnboardingContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "onboarding" } as const;

export const onboardingContent: OnboardingContent = {
  hero: {
    eyebrow: "Getting started, on your phone",
    title: "Connect from your own phone. Keep your number and your app.",
    description:
      "A Connect WhatsApp message arrives in your WhatsApp Business app. Tap it, log in to Facebook and confirm. No QR code and no new number.",
    details: "First month PKR 5,000 · No credit card · Same number, same phone app",
    cta: CTA,
  },
  setup: {
    eyebrow: "What we need from you",
    title: "Three things, and our staff help with each one.",
    bullets: [
      "A phone with the WhatsApp Business app on your business number. On regular WhatsApp? Move to the Business app on the same number.",
      "A Facebook login, used once for WhatsApp's official connection. Our staff help you create or recover one.",
      "Your stock list or your portal listings, so your plots, files and houses are ready for you to confirm.",
    ],
    imageAlt: "Person holding a phone, ready to connect",
  },
  steps: {
    eyebrow: "From first message to first week",
    title: "What happens after you message us",
    description:
      "Our staff guide you through each step. No demand goes to a buyer until you have confirmed it yourself.",
    defaultStep: 2,
    steps: [
      {
        title: "Message us on WhatsApp",
        body: "Send one message. We show you RightHand on a short call and check it fits how you sell, then agree a time to connect.",
      },
      {
        title: "Connect on your phone",
        body: "Tap the Connect WhatsApp message, log in to Facebook and confirm in your app. The link works once, for 15 minutes.",
      },
      {
        title: "Your past chats come in",
        body: "Clients you have already chatted with stay yours for good. RightHand learns your stock and the way you write.",
      },
      {
        title: "Confirm your stock",
        body: "Your stock is drafted from your chats and listings. Nothing is quoted to a buyer until you confirm it.",
      },
      {
        title: "Set up your phones",
        body: "Save RightHand's number, add your munshi's phone and pick your reply delay. It is 6 minutes unless you change it.",
      },
      {
        title: "Your first week",
        body: "Type stock changes, tap the checks, type aaj. Staff check replies daily, 10:00 to 23:00. A wrong reply pauses RightHand until fixed.",
      },
    ],
  },
  same: {
    eyebrow: "What stays the same",
    title: "Your number, your app, your chats and your old clients.",
    description:
      "You still see every message. If you reply in a chat, RightHand sends nothing. Old clients and saved contacts are never answered, and you can switch it off any time.",
    imageAlt: "Person checking messages on a phone",
  },
  closing: {
    title: "Bring your WhatsApp. Keep your phone.",
    description:
      "Send us one message. We show you RightHand on a short call, then you connect it on your own phone. First month PKR 5,000, no credit card, no lock-in.",
    cta: CTA,
    imageAlt: "Person sending a message on a phone",
  },
};
