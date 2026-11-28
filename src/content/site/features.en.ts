import type { FeatureGroupContent, HeroContent } from "./types";

/** /features copy (spec section 8): the complete, honest catalogue. */

export const featuresHero: HeroContent = {
  eyebrow: "Features",
  title: "Everything RightHand does, and what's coming next.",
  sub: "Each item is marked **Ready for pilot** (built, going live with our Lahore pilot) or **Coming soon** (planned, not built yet). We'd rather you know now than find out at setup.",
};

export const serviceLabel = "Service (people, not code)";
export const anchorsLabel = "Jump to a group";

export const featureGroups: FeatureGroupContent[] = [
  {
    id: "buyers",
    title: "For your buyers",
    ready: [
      { name: "Replies when you haven't", line: "New buyers get a reply in Roman Urdu or English, only if you haven't answered." },
      { name: "Waits for you by day", line: "09:30-23:00 it waits your delay (default 6 min, set 1-15). If you type, it stays silent." },
      { name: "Quick at night", line: "23:00-09:30 it greets and qualifies about 15 seconds after the buyer's last message." },
      { name: "One reply per burst", line: "Five quick messages from a buyer get one answer." },
      { name: "Remembers the chat", line: "Reads the recent messages and any quoted message, so follow-ups make sense." },
      { name: "One question at a time", line: "Area, size, budget, cash or instalments, timeline, visit day." },
      { name: "Writes like you", line: "Learns your tone from up to 12 of your own typed replies, personal details removed." },
      { name: '"Demand", never "final"', line: "Quotes only units you confirmed in the last 2 days, always as your demand." },
      { name: "No invented amounts", line: 'Any amount not matching a confirmed demand is rewritten; if it still doesn\'t match, the buyer hears "confirm karke batata hoon" and you\'re alerted.' },
      { name: '"Let me confirm" that comes back', line: "Unconfirmed unit: buyer told you're checking, you get a one-tap card, and your answer reaches every waiting buyer." },
      { name: "20-minute holding line", line: "No tap in 20 minutes: buyer told you'll reply yourself, and the chat is yours." },
      { name: "Never negotiates", line: "No bargaining, payment, token, NOC, possession, transfer, loan or legal answers." },
      { name: "Hands over at the right moment", line: "Bargaining, anger, call requests, asking for a person, or media without text: the chat comes to you." },
      { name: "8 replies a day per buyer", line: "The 9th message hands the chat to you. Keeps costs and loops in check." },
      { name: "Says it's automated", line: "Its first message tells the buyer it's your automated assistant." },
      { name: "STOP means stop", line: '"STOP", "band karo", "unsubscribe": no more messages, the buyer\'s number removed, and the stop remembered.' },
      { name: "Leaves your people alone", line: "Old chats, saved contacts and staff phones are never answered by the bot." },
      { name: "Promises only what happens", line: "It never promises a callback or visit the system won't keep. If it fails, it sends nothing." },
    ],
    soon: [
      { name: "Learns your reply speed", line: 'Delay that follows how fast you usually reply, and an "on site" mode.' },
      { name: "Buyer voice notes", line: "Understand buyers' voice notes to qualify them. Today they come to you." },
      { name: "Price modes", line: 'Choose "rate batao", "range batao" or "rate call pe".' },
      { name: "Co-broked wording", line: '"Demand suni hai, visit se pehle confirm" for units that aren\'t yours.' },
      { name: "Private quotes stay private", line: "A price you gave one buyer is never shown to another." },
      { name: "Plot and block checks", line: "The same no-invention check for plot numbers and blocks." },
      { name: "Visit slot offer", line: "A visit slot offered with the holding line." },
      { name: "21:00 waiting-buyer list", line: "Up to 10 waiting buyers each evening, messages ready to send." },
    ],
  },
  {
    id: "phone",
    title: "On your phone",
    intro: "You save one RightHand number. It messages only you and the phones you register. Type or tap; there's no app.",
    ready: [
      { name: "Stock updates in your words", line: 'Type or forward: "DHA 6 10 marla bik gaya", "#12 ka rate 1.45 crore".' },
      { name: "Read-back, then one tap", line: "It repeats what it understood; nothing changes until you tap [Theek hai]. [Ghalat] drops it." },
      { name: "Numbers read by rules", line: '"Dedh crore", "150 lac", "1.5 cr" all read the same. A figure it can\'t read changes nothing.' },
      { name: "Set a demand directly", line: "`price 12 1.45 crore`" },
      { name: "Ask about your business", line: '"DHA 6 mein kya hai?", "12 number ka kya scene hai?" Answers come only from your listings, recent chats and facts, with numbers masked.' },
      { name: "Aaj ka din", line: "Type `aaj`: overnight buyers, buyers waiting over 2 hours, stale units, most-asked units." },
      { name: "One-tap truth", line: '"Buyer waiting: #12 still PKR 1.5 crore?" [Haan] [Rate badla] [Bik gaya]. First tap wins, for every waiting buyer.' },
      { name: "A calm phone", line: "At most 5 new price checks a day." },
      { name: "10-minute Undo", line: "Undo any confirmation, rate change, sold tap or stock update; replies not yet sent are cancelled." },
      { name: "Hot list", line: "Type `hot`: up to 8 units buyers asked about most in 3 days. [Sab theek] confirms all; [Badlo] to send changes." },
      { name: "Buyer matching", line: "When a unit is added, comes back or drops in price, you see how many past buyers wanted something similar." },
      { name: "Ready messages you send", line: "`buyers 12`: up to 5 past buyers, each with a ready message to tap and send yourself. Nothing is sent for you." },
      { name: "Matching limits", line: "A buyer is suggested once per unit and at most once a week." },
      { name: "Handoff card", line: '"Ali (…4521): DHA 6, 1 kanal, ~1.6 cr cash, Sat visit" with [Main sambhalta hoon] / [Bot continue].' },
      { name: "Munshi and staff phones", line: "Register several phones. Every tap is recorded by the phone's last 4 digits; staff see buyer numbers masked." },
      { name: "Business facts", line: "Up to 40 short facts (office, hours, documents, areas) learned from your chats, editable by our team." },
    ],
    soon: [
      { name: "Voice-note stock updates", line: "Send updates as voice notes, with an hourly read-back card. Today, type or forward." },
      { name: "Morning card at 09:30", line: "Aaj ka din and the hot list arriving by themselves. Today, type `aaj` or `hot`." },
      { name: '"Ali ko kya bola tha?"', line: "Everything you said to a buyer, plus who confirmed each fact and when." },
      { name: "Promise reminders", line: 'Reminders for "kal pics bhejta hoon".' },
      { name: "Visit reminders", line: "Reminders before a buyer's visit." },
      { name: "More card options", line: 'Snooze, [Pata karta hoon], and "for everyone or just this buyer".' },
      { name: "Munshi routing", line: "Cards routed and worded for your munshi." },
      { name: "Co-broker fill", line: "Match your buyers with other dealers' stock." },
      { name: "Deal tracker", line: "Track deals and commission owed to you." },
      { name: "Monthly value report", line: "The 3x report, automatic. During the pilot our staff prepare it." },
    ],
  },
  {
    id: "service",
    title: "Managed service",
    ready: [
      { name: "Off switch", line: "Turn the bot off for your business any time." },
      { name: "Hand a chat back", line: "Our team or the portal returns a chat to the bot." },
      { name: "Your reply delay", line: "Set 1-15 minutes." },
      { name: "Setup and history import", line: "We connect your number and import your past chats, so RightHand learns your stock, tone and business facts." },
    ],
    service: [
      { name: "In-person setup", line: "About 2.5 hours in Lahore." },
      { name: "Daily reply checks", line: "Varcaz staff, 10:00-23:00, 7 days." },
      { name: "Monthly value report", line: "Named buyers and rupees, sent on WhatsApp." },
    ],
    soon: [{ name: "Staff follow-up", line: "Staff follow-up when the day's 5 price checks are used up." }],
  },
  {
    id: "data",
    title: "Your number & data",
    ready: [
      { name: "Keep your app", line: "Your WhatsApp Business app and number keep working; you still see every message." },
      { name: "Connect from your phone", line: "Tap a link in your WhatsApp Business app, log in to Facebook, confirm. No QR code. The link works once and expires in 15 minutes." },
      { name: "Replies only", line: "Your number only replies to people who messaged first. Anything proactive comes from RightHand's own number, to you." },
      { name: "Free-allowance budget", line: "Up to about 950 replies a month per business, inside WhatsApp's free allowance. All costs are ours." },
      { name: "Encrypted storage", line: "Your data is stored encrypted on AWS. Your WhatsApp access key is kept as an encrypted secret and deleted when you disconnect." },
      // Keep only after the backend owner confirms redact.py covers stored chat text (spec 8.6 dev note).
      { name: "Personal details stripped", line: "Phone numbers, emails, CNICs, IBANs and card numbers are removed from stored chat text." },
      { name: "Masked and logged", line: "Our staff see masked buyer numbers, and every staff access to your account is logged." },
      { name: "Kept until you ask", line: "We keep your chats and records (WhatsApp can't resend history), and delete them when you ask." },
    ],
    soon: [],
    links: [
      { label: "Privacy policy", to: "/privacy" },
      { label: "Delete your data", to: "/data-deletion" },
    ],
  },
];
