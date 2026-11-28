import { PROMISE } from "@/content/site/pricing.en";
import type { LegalDocument } from "./types";

export const termsOfUse = (entity: string, email: string, address = ""): LegalDocument => ({
  eyebrow: "RightHand",
  title: "Terms of Use",
  description: `The terms for using RightHand, a managed WhatsApp assistant by ${entity}.`,
  lastUpdated: "Last updated 29 November 2026",
  sections: [
    {
      id: "agreement",
      title: "About these terms",
      paragraphs: [
        `These terms are an agreement between you and ${entity} ("we", "us") for the use of RightHand. By using the service you accept these terms and our Privacy Policy.`,
      ],
    },
    {
      id: "the-service",
      title: "What the service does",
      paragraphs: [
        "RightHand is a managed service of software plus Varcaz staff, for property dealers. It replies to new buyers on the business's WhatsApp Business number, sends the business one-tap price checks, and hands deal talk back to the business.",
        "We are a service provider. We are not an agent, broker or party to any sale. Any deal is between the buyer and the business (and, where relevant, the owner of the property).",
      ],
    },
    {
      id: "business-accounts",
      title: "Business accounts",
      bullets: [
        "You must be at least 18 and able to act for the business you register.",
        "You are responsible for what happens under your account and your WhatsApp Business number.",
        "Give us accurate details and keep them current.",
      ],
    },
    {
      id: "connection-and-consent",
      title: "Connection and consent",
      paragraphs: ["The business:"],
      bullets: [
        "authorises connecting its existing WhatsApp Business app number through Meta's official signup;",
        "authorises importing up to 6 months of chats;",
        "authorises reading incoming messages and its own replies;",
        "confirms it has the right to share its customers' chats.",
      ],
      after: [
        "The business can disconnect at any time, which removes our access and stops replies. The assistant answers new contacts only.",
      ],
    },
    {
      id: "no-spam",
      title: "No spam",
      paragraphs: [
        "From the business number, RightHand sends only replies to people who messaged first; no broadcasts or cold messages. Matching suggestions go only to the owner. Opt-outs are honoured permanently.",
      ],
    },
    {
      id: "business-responsibilities",
      title: "Business responsibilities",
      bullets: [
        "Tap to confirm prices when asked.",
        "Register the phones of staff who answer for you.",
        "Keep your listings current, and list only property you are authorised to market.",
        "Follow WhatsApp's Business and Commerce policies and the laws that apply to your business and to advertising in Pakistan.",
      ],
    },
    {
      id: "ai-assistant",
      title: "The assistant",
      paragraphs: [
        'Prices are quoted as "demand", never final. The assistant does not negotiate, take token money, or answer legal, NOC, possession, transfer or loan questions.',
        "It may make mistakes. Undo is available for 10 minutes after a confirmation. Its replies are not legal, financial or valuation advice.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      paragraphs: ["Do not use RightHand to:"],
      bullets: [
        "Post false, misleading or fraudulent listings.",
        "Send spam or bulk messages to people who did not ask for them.",
        "Harass anyone, or collect other people's information without permission.",
        "Break, probe or overload our systems, or copy them.",
      ],
    },
    {
      id: "fees",
      title: "Fees",
      bullets: [
        "PKR 15,000 a month for a solo dealer and PKR 25,000 a month for an office.",
        "The first month is PKR 5,000 on either plan.",
        "The payment method is arranged at onboarding.",
        "No lock-in, and no share of your commission.",
        "All WhatsApp (Meta), AI and hosting costs are included and are never charged to you.",
      ],
      after: [`The 3x promise: ${PROMISE}`],
    },
    {
      id: "third-parties",
      title: "Third-party services",
      paragraphs: [
        "The service relies on WhatsApp (Meta Platforms) and Amazon Web Services. Their terms also apply to your use of them, and we are not responsible for outages or changes on their side.",
        "WhatsApp is a trademark of Meta Platforms, Inc.; RightHand is not affiliated with or endorsed by Meta. When voice notes are enabled, we will name the speech-recognition provider here.",
      ],
    },
    {
      id: "suspension",
      title: "Suspension and ending the service",
      paragraphs: [
        "You can stop at any time with one WhatsApp message. We may suspend or end an account that breaks these terms, puts buyers at risk or puts our WhatsApp access at risk.",
        "When you ask us to delete your data, we complete deletion within 30 days, as described on our Delete your data page.",
      ],
      link: { label: "Delete your data", to: "/data-deletion" },
    },
    {
      id: "disclaimers",
      title: "Disclaimers and liability",
      paragraphs: [
        "The service is provided \"as is\". We do not guarantee that listings are accurate or that the service is always available.",
        "To the extent the law allows, we are not liable for indirect or consequential losses, or for losses from sales or deals, and our total liability to a business is limited to the fees that business paid us in the three months before the claim.",
        "Businesses agree to cover our losses from claims caused by their listings or their breach of these terms.",
      ],
    },
    {
      id: "law",
      title: "Governing law",
      paragraphs: ["These terms are governed by the laws of Pakistan, and the courts of Pakistan have jurisdiction over any dispute."],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      paragraphs: ["We may update these terms. We will post changes here, update the date at the top and tell businesses before a significant change takes effect."],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [
        `Questions about these terms: ${email || "contact us through the business you are talking to"}.`,
        ...(address ? [`Postal address: ${address}`] : []),
      ],
    },
  ],
});
