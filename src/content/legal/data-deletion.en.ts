import type { LegalDocument } from "./types";

/**
 * Delete your data (spec 11.1).
 * Publish blocker: a written manual staff procedure (DynamoDB, S3 incl. archived history, audit records) must exist,
 * and the founder confirms the 30-day and 3-day figures and whether billing records are kept.
 */
export const dataDeletion = (entity: string, email: string): LegalDocument => ({
  eyebrow: "RightHand",
  title: "Delete your data",
  description: `RightHand is a service run by ${entity}. You can ask us to delete your data at any time. Deletion is handled by our team; there's no self-service button yet.`,
  lastUpdated: "Last updated 29 November 2026",
  sections: [
    {
      id: "buyers",
      title: "If you are a buyer who messaged a business using RightHand",
      bullets: [
        '**Quickest:** reply **STOP** or **"band karo"** in that chat. RightHand stops messaging you and deletes your phone number and the record of what you were looking for. We keep only a note, without your number, that you opted out, so you\'re never messaged again.',
        `**To delete everything:** email ${email} with the subject "Delete my data", from or mentioning the WhatsApp number you used. We may send a one-time confirmation message to that number to check it's yours.`,
      ],
    },
    {
      id: "businesses",
      title: "If you are a business using RightHand",
      bullets: [
        `Email ${email} from your account email, or message us on WhatsApp from your registered owner number, saying "Delete my business data".`,
        "We confirm the request with the account owner before deleting.",
        "We disconnect your number and delete your account, listings, chats, imported history, audio, settings and staff phones.",
      ],
    },
    {
      id: "what-we-keep",
      title: "What we keep",
      paragraphs: [
        "Records we must keep for security or law, such as staff access logs (kept 1 year) and billing records, then delete them.",
      ],
    },
    {
      id: "what-we-cant-delete",
      title: "What we can't delete",
      paragraphs: [
        "Messages already on your phone and your buyers' phones in WhatsApp, which WhatsApp controls.",
      ],
    },
    {
      id: "how-long",
      title: "How long",
      paragraphs: ["We confirm your request within 3 working days and complete deletion within 30 days."],
    },
    {
      id: "questions",
      title: "Questions",
      paragraphs: [email],
    },
  ],
});
