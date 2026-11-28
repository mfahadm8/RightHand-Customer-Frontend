import type { LegalDocument } from "./types";

export const privacyPolicy = (entity: string, email: string, address = ""): LegalDocument => ({
  eyebrow: "RightHand",
  title: "Privacy Policy",
  description: "How RightHand collects, uses and protects business and buyer data.",
  lastUpdated: "Last updated 29 November 2026",
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      paragraphs: [
        `RightHand is a managed WhatsApp assistant for property dealers in Pakistan, run by ${entity} ("we", "us"): software plus Varcaz staff who operate it.`,
        "When a buyer messages a business that uses RightHand, the business decides why the buyer's information is used, and we process it for the business to run the service. For business accounts and our own website, we decide how information is used.",
      ],
    },
    {
      id: "information-from-businesses",
      title: "Information we collect from businesses",
      bullets: [
        "Your name, business name, phone number and email, and the listings you add or we draft with you.",
        "Messages on your connected WhatsApp Business number, and imported chat history (up to 6 months at connect).",
        "Your own replies sent from your phone, used to update listings and to learn your tone (up to 12 redacted lines).",
        "Text, forwards and (when enabled) voice notes you send to RightHand's number.",
        "The phone numbers of staff you register.",
        "Taps and confirmations with their times, and a log of every price sent with its confirmation.",
      ],
    },
    {
      id: "information-from-buyers",
      title: "Information we collect from buyers",
      bullets: [
        "Your WhatsApp phone number and profile name.",
        "The messages you send to the business and the replies sent to you.",
        "A record of what you are looking for, such as area, size, budget and timing, as you tell us in the chat. This record is deleted when you opt out.",
      ],
      after: ["Our website needs no login and uses no advertising trackers."],
    },
    {
      id: "how-we-use",
      title: "How we use information",
      bullets: [
        "To answer buyers' questions about the business's listings on its behalf.",
        "To hand the conversation to the business or its staff whenever a person should take over.",
        "When a buyer asks about a unit whose details are old, we send the business a one-tap check.",
        "We suggest matching past buyers to the business; the business decides whether to message them. RightHand never messages a buyer from the business number on its own initiative.",
        "To keep the service secure, prevent abuse and fix problems.",
        "To improve the service using aggregated statistics that do not identify anyone.",
      ],
      after: ["We do not sell personal information and we do not use it for advertising."],
    },
    {
      id: "ai-assistant",
      title: "The assistant",
      bullets: [
        "It says in its first message that it is automated, and never claims to be human.",
        "By day it replies only after the business has had a few minutes to reply first.",
        "It states prices only as the business's demand.",
        "It hands over to the business on bargaining, a request for a person, or after 8 replies a day.",
      ],
      after: [
        "Replies may be written by an AI model (Anthropic Claude, run on Amazon Bedrock in our AWS account). Messages are sent to the model only to write a reply or to understand what a buyer is looking for. Amazon Bedrock does not use them to train models.",
        "The assistant can make mistakes. Prices, availability and terms are confirmed by the business, not by the assistant. A buyer can ask for a person at any time.",
      ],
    },
    {
      id: "voice-notes",
      title: "Voice notes",
      paragraphs: [
        "When enabled, voice notes may be converted to text by a speech-recognition service to update listings and understand buyers; audio is kept so staff can check figures. We will name the provider here when it is chosen.",
      ],
    },
    {
      id: "our-staff",
      title: "Our staff",
      bullets: [
        "Varcaz staff review conversations to run the service: they sample replies, check figures and call the business or its munshi.",
        "Staff tools mask phone numbers, and every staff access is logged.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share information with",
      bullets: [
        "The business the buyer is talking to, and the staff it registers (who see buyer numbers masked).",
        "Meta Platforms, which runs WhatsApp and delivers the messages. Meta's own privacy policy applies to your use of WhatsApp.",
        "Amazon Web Services, which hosts our systems and runs the AI model.",
        "A speech-recognition provider, when voice notes are enabled and the provider is chosen.",
        "Authorities, when the law requires it.",
      ],
      after: ["Each provider may use the information only to provide its service to us."],
    },
    {
      id: "storage-and-security",
      title: "Where information is stored and how it is protected",
      paragraphs: [
        "Information is stored on Amazon Web Services in the Asia Pacific (Sydney) region, so it is held outside Pakistan. It is encrypted in transit and at rest. Access is limited to the business it belongs to and to our staff who need it to run the service. Phone numbers are masked in our logs.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep information",
      bullets: [
        "We keep business and chat data, including imported history, audio and records, while the business has an account and until it asks us to delete it.",
        "When a buyer opts out we delete their number and requirements record and keep a note without the number.",
        "Staff access logs are kept 1 year.",
      ],
    },
    {
      id: "your-choices",
      title: "Your choices and rights",
      bullets: [
        'Reply STOP or "band karo" in the chat at any time. RightHand stops messaging you, deletes your number and the record of what you were looking for, and keeps only a note, without your number, that you opted out.',
        "Ask in the chat to speak to a person.",
        `Email ${email || "us"} to ask for a copy of your information, to correct it, or to delete it.`,
      ],
    },
    {
      id: "data-deletion",
      title: "How to delete your data",
      paragraphs: [
        "Buyers and businesses can ask us to delete their data at any time. Our Delete your data page explains how, what is deleted, and how long it takes.",
      ],
      link: { label: "Delete your data", to: "/data-deletion" },
    },
    {
      id: "children",
      title: "Children",
      paragraphs: ["RightHand is meant for adults. We do not knowingly collect information from anyone under 18."],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paragraphs: ["We will post any changes on this page and update the date at the top. If a change is significant, we will tell businesses before it takes effect."],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [
        `Questions about this policy: ${email || "contact us through the business you are talking to"}.`,
        ...(address ? [`Postal address: ${address}`] : []),
      ],
    },
  ],
});
