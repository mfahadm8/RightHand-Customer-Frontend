import type { FaqItem } from "./types";

/** Home FAQ (spec 6.9). Also emitted as FAQPage JSON-LD. */
export const homeFaq = {
  title: "Frequently asked questions",
  items: [
    {
      q: "Will it reply to my old clients, family or other dealers?",
      a: "No. It answers new contacts only. Anyone you've chatted with before, your saved contacts and your staff phones stay yours for good. If you or your munshi send even one message in a chat, that chat is yours.",
    },
    {
      q: "What if it quotes a wrong price?",
      a: "It can't send an amount you didn't confirm in the last 2 days. Any other figure is blocked, and it says it will confirm with you. If you tap the wrong button, you have 10 minutes to Undo.",
    },
    {
      q: "Will my number get banned or charged?",
      a: "Your number only replies to people who messaged you first. No broadcasts, no cold messages. We watch your number's health with Meta, and all WhatsApp and AI costs are ours. No service can promise zero risk, so we keep your number to replies only.",
    },
    {
      q: "Do I keep my phone, app and chats?",
      a: "Yes. You keep using the WhatsApp Business app on your phone and see every message. If you use regular WhatsApp today, we move you to the Business app on the same number at setup. We check your broadcast lists and linked devices with you before connecting.",
    },
    {
      q: "Will buyers know it's a bot?",
      a: "Yes. Its first message says it's your automated assistant. It writes in your tone, but never pretends to be you, and hands over the moment a buyer wants a person.",
    },
    {
      q: "Does it understand voice notes?",
      a: "Not yet. Coming soon. Today a buyer's voice note comes straight to you, and you send stock updates by typing or forwarding.",
    },
    {
      q: "What's the contract?",
      a: "No lock-in. Pay monthly; stop with one WhatsApp message. We never take a share of your commission.",
    },
    {
      q: "Is it only for property dealers?",
      a: "For now, yes, and only in Lahore during the pilot. Other businesses come later.",
    },
  ] as FaqItem[],
  dataNote: {
    before: "Your data: encrypted, never sold, deleted when you ask. Read our",
    privacy: "Privacy policy",
    and: "and",
    deletion: "how to delete your data",
  },
};

/** /how-it-works FAQ (spec 7.7). */
export const howItWorksFaq = {
  title: "Questions about how it works",
  items: [
    {
      q: "What if I reply at the same time as the bot?",
      a: "If your message arrives during the wait, RightHand sends nothing.",
    },
    {
      q: "Can my munshi answer the cards?",
      a: "Yes. Register his phone, and his taps count and are recorded by the last 4 digits of his number. He sees buyer numbers masked.",
    },
    {
      q: "What does the buyer see after 20 minutes with no tap?",
      a: '"Owner abhi masroof hain, woh khud yahin jawab denge." The chat then waits for you.',
    },
  ] as FaqItem[],
};

/** /onboarding FAQ (spec 9.8). */
export const onboardingFaq = {
  title: "Questions about setup",
  items: [
    {
      q: "Do I really need Facebook?",
      a: "Yes. WhatsApp's official connection requires a Facebook login on your phone, once. We help you create or recover one on the visit.",
    },
    {
      q: "Can I disconnect?",
      a: "Yes, any time. Disconnecting removes our access and stops all replies. Your number and app carry on as before.",
    },
    {
      q: "I change phones or my munshi changes.",
      a: "Tell us and we update the registered phones. Moving to a different business number means connecting again.",
    },
    {
      q: "What about voice notes?",
      a: "Coming soon. For now, type or forward stock changes. That's one of the habits we teach.",
    },
    {
      q: "How do I cancel?",
      a: "Send us one WhatsApp message. No lock-in, no fees for leaving.",
    },
  ] as FaqItem[],
};
