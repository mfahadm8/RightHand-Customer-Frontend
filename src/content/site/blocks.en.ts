import type { ChatMockContent, ControlCardContent } from "./types";

/** Shared copy blocks (spec section 5), used on several pages. */

export const numberNeverSends = {
  title: "What your WhatsApp number will never send",
  items: [
    "No broadcasts, no bulk or cold messages",
    "No messages to anyone who hasn't messaged you first",
    "No messages to your old clients, family, other dealers or your staff",
    'Nothing after a buyer says STOP or "band karo"',
  ],
  footnote:
    "We watch your number's health with Meta and you have an off switch. We don't promise zero risk; we keep your number to replies only.",
};

export const neverDo = {
  title: "What RightHand will never do",
  items: [
    "Make or take calls",
    "Bargain, or talk about final price, token or payment",
    "Answer NOC, possession, transfer, loan or legal questions",
    "Invent a price you didn't confirm",
    "Pretend to be you or a human",
    "Message your groups, Status or old contacts",
    "Post on Zameen, OLX or anywhere else",
  ],
};

const BUYER_CHAT = "Buyer chat on your number";
const RIGHTHAND_CHAT = "RightHand's number, to you";

/** 5.4 The honest case: the buyer asks about a unit you haven't confirmed. */
export const mockA: ChatMockContent = {
  label: BUYER_CHAT,
  messages: [
    { side: "in", text: "DHA 6 #12 available hai? Rate kya hai?", time: "1:12 am" },
    {
      side: "out",
      text: "Assalam o alaikum! Main Malik Estate ka automated assistant hoon. Ji, main owner se confirm karke yahin batata hoon. Aap cash dekh rahe hain ya instalments?",
      time: "1:12 am",
    },
  ],
};

export const mockAControl: ControlCardContent = {
  lines: [
    { text: "Buyer waiting: #12 DHA 6, 1 kanal, still PKR 1.5 crore?", buttons: ["Haan", "Rate badla", "Bik gaya"] },
  ],
  undo: true,
  caption: "One tap answers every buyer waiting on #12. 10-minute Undo.",
};

/** 5.5 A price you confirmed in the last 2 days. No timestamp in the bubble (not enforced yet). */
export const mockB: ChatMockContent = {
  label: BUYER_CHAT,
  messages: [
    { side: "in", text: "#12 ka kya demand hai?" },
    { side: "out", text: "Ji, #12 (DHA 6, 1 kanal) ki demand PKR 1.5 crore hai. Visit ke liye kaunsa din theek rahega?" },
  ],
  caption: "It says 'demand', never 'final'. The amount must equal one you confirmed.",
};

/** 5.6 The honest worst case: nobody tapped within 20 minutes. */
export const mockC: ChatMockContent = {
  label: BUYER_CHAT,
  messages: [{ side: "out", text: "Owner abhi masroof hain, woh khud yahin jawab denge." }],
  caption: "If nobody taps within 20 minutes, the buyer is told you'll reply yourself, and the chat becomes yours.",
};

/** 5.7 Control cards on RightHand's number. */
export const handoffCard: ControlCardContent = {
  lines: [
    {
      text: "Ali (…4521): DHA 6, 1 kanal, ~1.6 crore cash, wants a Saturday visit. Asked for a call.",
      buttons: ["Main sambhalta hoon", "Bot continue"],
    },
  ],
};

export const aajCard: ControlCardContent = {
  lines: [
    {
      text: "Raat ke buyers: 3 · 2 ghante se intezar: 2 · Purane units: #7, #15 · Sab se zyada poochay gaye: #12, #4 (type 'hot')",
    },
  ],
  caption: "Sent when you type `aaj`.",
};

export const matchingCard: ControlCardContent = {
  lines: [
    { text: "#12 ka rate kam hua. 4 buyers ne milta julta poocha tha. 'buyers 12' likhein." },
    { text: "Ali (…4521): '1 kanal DHA 6 cash' · 26 Nov", buttons: ["Message ready, tap to send"] },
  ],
};

export const stockReadBack: ChatMockContent = {
  label: RIGHTHAND_CHAT,
  messages: [
    { side: "out", text: "DHA 6 10 marla bik gaya" },
    { side: "in", text: "Samjha: #9 DHA 6, 10 marla, sold.", buttons: ["Theek hai", "Ghalat"] },
  ],
};

export const chatLabels = { buyer: BUYER_CHAT, righthand: RIGHTHAND_CHAT };
