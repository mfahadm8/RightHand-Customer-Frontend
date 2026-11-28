/**
 * /onboarding copy. PLACEHOLDER from the foundation pass; rewritten by builder "content-onboarding"
 * (docs/website/copy-process.md, docs/website/product-facts.md section 5). The page also shows the home
 * pricing block (homeContent.pricing).
 */
import type { OnboardingContent } from "./types";

const CTA = { label: "Start on WhatsApp", context: "onboarding" } as const;

export const onboardingContent: OnboardingContent = {
  hero: {
    eyebrow: "Getting started",
    title: "Connected from your own phone, with our staff to help.",
    description: "No new number, no new app, no QR code and no credit card.",
    details: "Your first month is PKR 5,000 on either plan.",
    cta: CTA,
  },
  setup: {
    eyebrow: "What you need",
    title: "Three things, and we help with each one.",
    bullets: [
      "A phone with the WhatsApp Business app on your business number.",
      "A Facebook login. Our staff help you create or recover one.",
      "Your stock list or your portal listings.",
    ],
    imageAlt: "Dealer with his phone ready for setup",
  },
  steps: {
    eyebrow: "The steps",
    title: "From your first message to your first buyer reply",
    description: "Most of this happens on your phone. Our staff guide you through each step.",
    defaultStep: 1,
    steps: [
      { title: "Start on WhatsApp", body: "Send us a message and see RightHand on a short call. We check it fits your business." },
      { title: "Connect on your phone", body: "A Connect WhatsApp message arrives in your Business app. Tap it, log in to Facebook and confirm." },
      { title: "Bring in your chats", body: "Your past chats come in, so old clients stay yours and RightHand learns your stock." },
      { title: "Check your stock", body: "Your stock is drafted from your chats. Nothing is quoted until you confirm it." },
      { title: "Register your phones", body: "Save RightHand's number, add your munshi and staff phones, and set your reply delay." },
      { title: "Start your first month", body: "PKR 5,000. Our staff check replies every day between 10:00 and 23:00." },
    ],
  },
  same: {
    eyebrow: "What stays the same",
    title: "Your number, your app, your chats and your clients.",
    description: "Old clients and saved contacts are never messaged. You see every chat and can switch RightHand off at any time.",
    imageAlt: "Dealer using his usual WhatsApp app",
  },
  closing: {
    title: "Ready when you are. Start with one message.",
    description: "Start on WhatsApp and we will set up a short call to show you RightHand.",
    cta: CTA,
    imageAlt: "Dealer sending a WhatsApp message",
  },
};
