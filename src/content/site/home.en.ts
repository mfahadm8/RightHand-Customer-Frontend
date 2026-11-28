import type { HeroContent, Step, TitledText } from "./types";

/** Home one-pager copy (spec section 6). */

export const homeHero: HeroContent = {
  eyebrow: "For property dealers · Pilot open in Lahore",
  title: "Koi buyer bina jawab ke na jaye.",
  titleLine: "No buyer left without an answer, even when you're on site, on a call or asleep.",
  sub: "RightHand replies to new buyers on your own WhatsApp Business number when you can't, and only quotes prices you've confirmed. Real Varcaz staff set it up with you and check its work.",
  textLink: { label: "See how it works ↓", to: "#how" },
  trustLine: "First month PKR 5,000 · No lock-in · All WhatsApp & AI costs on us",
};

export const riskStripLabel = "Our promise";

export const riskStrip = [
  "3x its fee, shown monthly by name, or we stop billing",
  "**Pehla mahina sirf PKR 5,000**",
  "Best for 60+ WhatsApp inquiries a month",
];

export const problem = {
  title: "Stop losing buyers to the dealer who replied first.",
  sub: "The same plot is posted by 3-6 dealers. The first one who replies usually gets the visit.",
  cards: [
    {
      title: "Raat ko message, subah tak buyer gaya.",
      body: "Buyers write at night, on Sundays, while you're on site or on another call. By the time you reply, they've spoken to someone else.",
    },
    {
      title: "Rate aap ke dimagh mein hai.",
      body: "Prices and availability change in your calls and dealer groups. Nobody else can answer safely, and quoting a sold plot costs you credibility.",
    },
    {
      title: '"Socha ke batata hoon"... aur phir kuch nahin.',
      body: "When a price drops or a unit comes back, nobody remembers which past buyers wanted it.",
    },
  ] as TitledText[],
};

export const homeSteps = {
  title: "Set up in one visit. Then just keep using WhatsApp.",
  steps: [
    {
      title: "We connect your number, from your phone.",
      body: 'A "Connect WhatsApp" link arrives in your WhatsApp Business app. You tap it, log in to Facebook, and confirm. There\'s no QR code, and our staff do it with you in person.',
    },
    {
      title: "It replies only if you haven't.",
      bullets: [
        "By day it waits for you first: 6 minutes by default, and you can set 1 to 15.",
        "If you type, it stays silent and the chat is yours.",
        "At night it greets and qualifies new buyers within seconds.",
      ],
    },
    {
      title: "You confirm the truth with one tap.",
      bullets: [
        "If a buyer asks about a unit you haven't confirmed in the last 2 days, RightHand's own number sends you a card: [Haan] [Rate badla] [Bik gaya].",
        "One tap answers every buyer waiting on that unit.",
      ],
    },
  ] as Step[],
  link: { label: "Full walkthrough →", to: "/how-it-works" },
};

export const guardrails = {
  title: "It never invents a price.",
  sub: "Silence costs you a buyer. A wrong price costs you your name. RightHand is built so it can't quote one.",
  items: [
    'Every amount it sends must equal a demand you confirmed in the last 2 days. If not, it says "Ji, main owner se confirm karke yahin batata hoon" and asks you.',
    'It says "demand", never "final".',
    "It never bargains, and never discusses payment, token, NOC, possession, transfer, loans or legal matters. Those come straight to you.",
    "It answers new contacts only. Chats with your old clients, family, other dealers and staff stay yours for good.",
    "Its first message says it's your automated assistant.",
    'Any buyer can reply STOP or "band karo", and it never messages them again.',
  ],
};

export const onYourPhone = {
  title: "Your right hand, on one extra WhatsApp number.",
  sub: "You save one RightHand number. It messages only you and the staff phones you register. No app to learn.",
  cards: [
    {
      title: "When a buyer needs you, you get the summary.",
      body: 'Bargaining, a call request, anger or "kisi insaan se baat karni hai" hands the chat to you with a one-line card.',
    },
    {
      title: "Your day, in one message.",
      body: "Type `aaj`: buyers who wrote overnight, buyers waiting on you for over 2 hours, and units going stale.",
    },
    {
      title: "Past buyers, brought back.",
      body: "When a unit comes back or its price drops, RightHand tells you how many past buyers wanted something like it. It gives you ready messages to tap and send yourself.",
    },
  ] as TitledText[],
  comingSoon: "Voice notes, the automatic morning card and follow-up reminders are coming soon.",
  link: { label: "All features, ready and coming →", to: "/features" },
};

export const managed = {
  title: "Not just software. A team that runs it with you.",
  items: [
    { title: "In-person setup in Lahore.", body: "About 2.5 hours at your office, with your munshi." },
    {
      title: "Daily checks.",
      body: "During the pilot, Varcaz staff review RightHand's replies every day, 10:00-23:00, 7 days a week.",
    },
    {
      title: "You stay in control.",
      body: "An off switch for the bot, any chat handed back to you, and your reply delay set by you.",
    },
  ] as TitledText[],
  honestLine: (entity: string) =>
    `RightHand is run by ${entity}, the team behind Calls Insight. We're starting with a small pilot group of Lahore dealers, so seats are limited.`,
  founderLine: (name: string, number: string) => `Talk to ${name} directly: ${number}`,
};
