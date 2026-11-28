import type { ChatMockContent, ControlCardContent, HeroContent, Step, TitledText } from "./types";
import { chatLabels } from "./blocks.en";

/** /how-it-works copy (spec section 7). */

export const howHero: HeroContent = {
  eyebrow: "How it works",
  title: "Your munshi that never sleeps, and never quotes a wrong price.",
  sub: "From a buyer's first message to the moment the deal is back in your hands.",
};

export const loop = {
  title: "From a buyer's first message to your handoff, step by step",
  steps: [
    {
      title: "A new buyer writes to your number.",
      body: "Several quick messages get one reply, not five. Contacts you've chatted with before are skipped completely.",
    },
    {
      title: "RightHand waits for you first.",
      bullets: [
        "By day it waits your set delay (default 6 minutes, 1-15).",
        "If you or your munshi type, it sends nothing.",
        "At night it replies about 15 seconds after the buyer's last message.",
      ],
    },
    {
      title: "It qualifies, one question at a time.",
      body: 'Area, size, budget, cash or instalments, timeline, visit day. It writes in your tone (learned from your own past replies) and remembers the recent conversation, so "kitne ka?" makes sense.',
    },
    {
      title: "It quotes only what you confirmed.",
      bullets: [
        "Confirmed in the last 2 days: it gives the demand.",
        "Not confirmed: it tells the buyer it's checking with you, and you and your registered phones get a one-tap card.",
        "The first tap wins and answers every buyer waiting on that unit.",
        "No tap in 20 minutes: the buyer is told you'll reply yourself, and the chat is yours.",
        "At night this card reaches your phone too; if you're asleep, the 20-minute line goes to the buyer.",
      ],
    },
    {
      title: "Deal talk comes to you.",
      body: 'Bargaining, a call request, anger, asking for a person, a photo or voice note without text, or a 9th message in a day: the buyer hears "[your name] will reply here personally", and you get the handoff card with [Main sambhalta hoon] / [Bot continue].',
    },
    {
      title: "Every month: what it earned you.",
      body: "Our staff send you named buyers and rupees from your own chats, counted strictly.",
      bullets: ["Prepared by our staff during the pilot. The automatic report is coming soon."],
    },
  ] as Step[],
};

/** Step 1 mock: a burst of buyer messages gets one reply. */
export const burstMock: ChatMockContent = {
  label: chatLabels.buyer,
  messages: [
    { side: "in", text: "Assalam o alaikum" },
    { side: "in", text: "DHA 6 #12 available hai?" },
    { side: "in", text: "Rate kya hai?" },
    {
      side: "out",
      text: "Assalam o alaikum! Main Malik Estate ka automated assistant hoon. Ji, main owner se confirm karke yahin batata hoon. Aap cash dekh rahe hain ya instalments?",
    },
  ],
  caption: "Three quick messages, one reply.",
};

/** Step 2 mock: the reply timing, shown as two plain rows. */
export const timingMock = {
  label: "When it replies",
  rows: [
    { title: "By day", value: "Waits 6 min (you set 1-15)" },
    { title: "You typed?", value: "Sends nothing" },
    { title: "At night", value: "About 15 seconds" },
  ],
};

/** Step 6 mock: what the monthly report covers. No figures. */
export const reportMock: ControlCardContent = {
  lines: [
    { text: "Monthly report (sample): named buyers rescued · visits reached · commission you confirmed · against 3x your fee" },
  ],
  caption: "Prepared by our staff during the pilot.",
};

export const owners = {
  title: "Every chat has one owner, and it's you when you want it.",
  items: [
    { title: "Bot:", body: "a new buyer RightHand is helping." },
    {
      title: "Yours:",
      body: "any chat you or your munshi wrote in. It stays yours until 7 quiet days pass, or until you hand it back.",
    },
    { title: "Off:", body: "turn RightHand off for your whole business, any time." },
  ] as TitledText[],
};

export const limits = {
  title: "Limits, stated plainly.",
  items: [
    "Up to 8 replies per buyer a day; then the chat comes to you. If you tap [Bot continue] on a chat that hit this limit, its next message still comes to you until the day resets.",
    "Up to about 950 replies a month per business, inside WhatsApp's free allowance. If a very busy month reaches it, RightHand goes quiet and you answer as normal. Our staff tell you when you're close.",
    "Up to 5 new price checks a day. After that, the buyer is told you'll confirm, and the chat waits for you.",
    "Voice notes are not understood yet (coming soon).",
  ],
};
