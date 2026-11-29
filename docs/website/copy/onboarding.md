# /onboarding copy: reasoning

Source file: `src/content/site/v2/onboarding.ts`. Process: `docs/website/copy-process.md`. Facts: `docs/website/product-facts.md` (sections 2.12, 4, 5, 6, 8).

## Stage 0. Decisions applied

| Decision | Applied here |
|---|---|
| Audience | A dealer who already wants RightHand and is worried about what setup costs him: his number, his app, his old clients, a card, a QR code, time. |
| Core tension for this page | "Will connecting this break my WhatsApp or cost me clients?" |
| Core value for this page | Connect from your own phone in a few taps; everything you rely on stays as it is. |
| Lead message | Phone-only connect (spec 0008, built). The in-person visit (spec 0009, about 2.5 hours) is **not** promised, because it is open decision 4. If Fahad picks the visit, only step 1 and the closing line need a change. |
| CTA | "Start on WhatsApp", context `onboarding`. Hero and closing only. Setup and steps have no button. The pricing band (from `homeContent.pricing`) carries its own. |
| Punctuation, case | No em dash, sentence case, no "!!". |

## Stage 1. Spine for this page

1. Tension: connecting feels risky. Hero answers it at once: own phone, own number, own app.
2. Recognition: "what do I need?" Three things, staff help.
3. Mechanism: six ordered steps, message to first week.
4. Price: the shared pricing block.
5. Reassurance: what stays the same.
6. Objections: `onboardingFaq` (owned by content-faq-seo).
7. Close: "Bring your WhatsApp. Keep your phone." (copy-process 3.2, close pattern).

Headings read alone: "Connect from your own phone. Keep your number and your app." / "Three things, and our staff help with each one." / "What happens after you message us" / (pricing) / "Your number, your app, your chats and your old clients." / "Bring your WhatsApp. Keep your phone."

## Stage 2-3. Section by section

### Hero (PageHeroSection)
- User question: "Is this going to mess with my phone?"
- Message that must land: own phone, own number, own app; a few taps.
- Title (11 words) states the new state for the reader, then the two things he fears losing.
- Description (24 words) is the exact connect flow from 2.12: Connect WhatsApp message, Facebook login, confirm. "No QR code" is the one allowed use of "QR".
- Details: first month PKR 5,000 on either plan, no credit card, WhatsApp and hosting costs on us (section 4). Price sits in the first view so it is never a surprise.
- Failure mode avoided: mechanism jargon ("coexistence", "Embedded Signup") is banned and absent.

### What we need from you (SetupSection)
- User question: "What do I have to bring?"
- Bullets map 1:1 to section 5 "What he needs". The regular WhatsApp case is answered in the bullet where it comes up (rule: answer objections where they come up). Facebook is framed as "used once" with staff help (objection table: "Facebook zaroori hai?").
- No CTA: the hero button is still close; a second button would share the view.

### Steps (StepsSection)
- User question: "What happens after I tap the button, and how long until it works?"
- Six steps (CI max), titles 3-4 words, bodies 15-23 words, in the order the dealer lives them. Section 5 has seven steps; "three habits" and "first month, staff check daily" are merged into "Your first week" because the task asks what happens in week one.
- Exact facts used: link works once, 15 minutes (2.12); old chatted clients stay his for good (2.1); nothing quotable until he confirms (5.4, 2.2); reply delay 6 minutes default (2.1); habits: type stock changes, tap checks, type `aaj` (5.6); staff hours 10:00 to 23:00 stated, never implying night watch (section 4); a wrong reply pauses the bot until fixed (5.7).
- Support line names the trust guardrail once: no demand reaches a buyer before he confirms.
- `defaultStep: 2` opens on the connect step, the biggest worry, instead of the obvious "message us".
- Not claimed: a call or a visit, Zameen/OLX by name (kept as "listings"), payment method (section 4 says "arranged at setup"; left off).

### What stays the same (SplitNoteSection)
- User question: "What changes for my clients and me?"
- "If you reply in a chat, RightHand sends nothing" (2.1, steps back) and "old clients and saved contacts are never answered" (2.1, new buyers only), plus the off switch (2.11). Says "never answered", not "never messaged", because the bot never messages anyone first either way; "answered" is the precise behaviour.

### Closing (ClosingCtaSection)
- Title closes the opening tension with the copy-process close pattern.
- Description says exactly what happens after the click: one message, fit check, connect together. Repeats the three anxiety removers that matter at decision time: PKR 5,000 first month, no credit card, no lock-in (section 4). No new promise.

## Banned-word check
None of: "never miss", "24/7", "zero risk", "final price", "live", "coexistence", "templates", "wa.me", em dash. No stats, testimonials or logos. No phone numbers.

## Image alts
The SetupSection, SplitNote and Closing images are still the CI placeholder photos (open decision 1), so the alts describe what is in them ("person holding a phone") rather than claiming a dealer.
