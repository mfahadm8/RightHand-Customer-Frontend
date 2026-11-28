/**
 * FAQ copy per page. PLACEHOLDER from the foundation pass; rewritten by builder "content-faq-seo"
 * (five real objections per page, answers 20-35 words, docs/website/product-facts.md section 6).
 */
import type { FaqSectionContent } from "./types";

const dataNote = {
  text: "How we handle buyer and business data:",
  links: [
    { label: "Privacy policy", to: "/privacy" },
    { label: "Delete your data", to: "/data-deletion" },
  ],
};

export const homeFaq: FaqSectionContent = {
  eyebrow: "Before you start",
  title: "What dealers usually ask first",
  description: "Straight answers about prices, your number and your clients.",
  items: [
    { q: "Will it quote a wrong price?", a: "It can only send an amount you confirmed in the last 2 days. Anything else is blocked and the buyer hears it is being confirmed. A wrong tap has a 10-minute Undo." },
    { q: "Will it message my old clients?", a: "No. It answers new contacts only. Anyone you have chatted with, your saved contacts and your staff phones stay yours for good." },
    { q: "Do I need a new number or app?", a: "No. You keep your number and the WhatsApp Business app, and you see every message. If you write in a chat, RightHand sends nothing." },
    { q: "Will buyers know it is a bot?", a: "If a buyer asks, it says plainly that it is an automated assistant. It hands the chat to you the moment the buyer wants a person." },
    { q: "Does it bargain for me?", a: "Never. Bargaining, token, payment, transfer and legal questions come straight to you with a short card, and the chat becomes yours." },
  ],
  note: dataNote,
};

export const howItWorksFaq: FaqSectionContent = {
  eyebrow: "Questions about the details",
  title: "How the rules work in practice",
  description: "What happens when you are busy, when nobody taps, and when you reply yourself.",
  items: [
    { q: "What if I reply myself?", a: "RightHand sends nothing. Any message you write makes that chat yours until it has been quiet for 7 days or you hand it back." },
    { q: "What if nobody taps the ask?", a: "After 20 minutes the buyer is told you will reply yourself, and the chat becomes yours. At most 5 new asks go out per day." },
    { q: "Can my munshi tap the buttons?", a: "Yes. Every registered phone gets the ask, the first tap wins, and each tap is recorded by the phone's last 4 digits." },
    { q: "Does it understand voice notes?", a: "Not yet, it is coming soon. Today buyer voice notes come to you, and stock updates are typed or forwarded." },
    { q: "Can my number get banned?", a: "Your number only replies to people who messaged first. There are no broadcasts. We watch its health, and nobody can promise zero risk." },
  ],
};

export const onboardingFaq: FaqSectionContent = {
  eyebrow: "Before setup",
  title: "Questions about getting started",
  description: "What you need, what it costs, and how to stop.",
  items: [
    { q: "Do I need a credit card?", a: "No. Your first month is PKR 5,000 on either plan, and payment is arranged at setup. There is no lock-in." },
    { q: "Why do I need Facebook?", a: "WhatsApp's official connection needs a Facebook login once. Our staff help you create or recover one during setup." },
    { q: "Is there a QR code?", a: "No QR code. A Connect WhatsApp message arrives in your Business app. You tap it, log in and confirm. The link expires in 15 minutes." },
    { q: "Who pays for WhatsApp and AI?", a: "Varcaz pays every Meta and AWS cost. They are never billed to you, and we take no share of your commission." },
    { q: "How do I stop?", a: "Switch RightHand off or disconnect at any time, and cancel with one WhatsApp message to us." },
  ],
  note: dataNote,
};
