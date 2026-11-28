import type { HeroContent, Step } from "./types";

/** /onboarding copy (spec section 9). */

export const onboardingHero: HeroContent = {
  eyebrow: "Getting started",
  title: "Set up in one visit. Then just keep using WhatsApp.",
  sub: "We come to your office in Lahore. First month PKR 5,000.",
};

export const fitCheck = {
  title: "Is RightHand right for you?",
  yes: [
    "You're a property dealer in Lahore.",
    "You get 60+ WhatsApp inquiries a month on one number.",
    "Buyers often message when you're on site, on calls or asleep.",
  ],
  note: "If you get fewer inquiries, we'll tell you honestly on the demo that it may not pay for itself yet.",
};

export const onboardingSteps = {
  title: "From demo to month-end review",
  steps: [
    {
      title: "15-minute WhatsApp demo.",
      body: "We show you real cards and chats, and check your inquiry volume and setup.",
    },
    {
      title: "Setup visit, about 2.5 hours, at your office:",
      bullets: [
        "Connect your number: a link in your WhatsApp Business app, Facebook login, confirm. No QR code.",
        "Import your past chats, so RightHand learns your stock, tone and office facts.",
        "Draft your stock from your chats and your Zameen/OLX listings, marked yours or co-broked.",
        "Set your daytime reply delay.",
        "Register your munshi's and staff phones; meet your munshi.",
        "Learn three habits: forward or type stock changes, tap the cards, and type `aaj` for your day.",
      ],
    },
    {
      title: "First 30 days.",
      body: "Our staff review replies daily (10:00-23:00). If a reply is wrong, we pause the bot and fix it with you.",
    },
    {
      title: "Month-end review.",
      body: "Named buyers and rupees from your own chats, against the 3x line. You decide whether to continue.",
    },
  ] as Step[],
};

export const youNeed = {
  title: "What you'll need",
  items: [
    "Your phone with the **WhatsApp Business app** on your business number. On regular WhatsApp? We'll switch you on the same number.",
    "A **Facebook login** on that phone. Don't have one? We help you on the visit.",
    "Your current stock list, or your Zameen/OLX listings.",
    "About 2.5 hours, ideally with your munshi present.",
    "A few seconds a day to tap cards.",
  ],
};

export const staysSame = {
  title: "What stays the same",
  body: "Your number. Your app. Your chats and contacts. Your existing clients, who RightHand never messages.",
  note: "Before connecting, we check how you use broadcast lists and linked devices, and tell you about anything that changes.",
};
