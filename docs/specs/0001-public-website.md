# RightHand public website: final spec (v1, 2026-11-29)

A developer can build from this directly. Repo: `H:\Varcaz-Dealers\Varcaz-Dealers-Customer-Frontend`. I edited no files.

**Spot-checks I ran against the backend specs:**
- Spec 0009 F2, F3, F4 and F5 Built/Remaining notes.
- Spec 0004, which says "approved and built 2026-11-27". History import is built; it depends on the 0003 history worker.
- `.env.example` (only `VITE_CONTACT_EMAIL` and `VITE_LEGAL_ENTITY` exist).
- `src/config/site.ts`.
- `src/components/shared`.

---

## 0. Ground rules (they apply to every page)

1. **Status labels.** Use exactly two text chips, never colour alone:
   - **"Ready for pilot"**: built in code. It goes live once Meta approval and the pilot start.
   - **"Coming soon"**: listed as Remaining in spec 0009.
   - Never write "Live" or "Live now". Nothing is live until Meta approval and Gate 0.
2. **No social proof that doesn't exist.**
   - No testimonials, logos, customer counts, review stars, "trusted by", results or rupee estimates.
   - Do not show the 38-90k value model anywhere.
3. **Never market these:**
   - the rejected feasibility plan ("never state price", weekly roll-call);
   - groups or Status watching, calls, negotiation, token handling, posting to portals, market estimates;
   - a public demo bot number;
   - other industries as live (one FAQ line only: "later");
   - 360 tours and listing pages.
4. **Banned words in public copy:**
   - "never miss", "24/7", "zero risk", "AI closes deals", "final price", "QR", "auto-deleted";
   - "coexistence", "second responder", "validator", "24-hour window", "templates", "HMAC", "LLM", "Bedrock", "control chat", "echo", "wa.me" (as a word);
   - "48h". Say "in the last 2 days" instead.
5. **Night truth.** At night the bot greets and qualifies within seconds. It states a price only if the dealer confirmed it in the last 2 days. Otherwise it says it will confirm. Don't imply night answers to unconfirmed prices.
6. **3x promise.** Use one wording everywhere (home, pricing, onboarding, terms, FAQ):
   > "Every month we show you named buyers and rupees from your own chats. If it's under 3x your fee for 2 months, we call to fix it, or we stop billing."
7. **Staff claims.** Always tie them to hours: "Varcaz staff, 10:00-23:00, 7 days". Never imply staff watch at night.
8. **Voice.** Always say "Voice notes: coming soon. Today, type or forward."
9. **Language.** English with light Roman Urdu. Put the Roman Urdu phrase in bold first, then the English, so a non-Urdu reader can still follow.
10. **"Illustrative" tag.** Every chat or card mock carries a small "Illustrative" tag.

## 1. Config and CTA mechanism

**New env vars**, added to `.env.example` and `src/config/site.ts`:

```
VITE_SALES_WHATSAPP=        # digits only, intl format e.g. 923001234567 (founder to supply)
VITE_CONTACT_EMAIL=contact@varcaz.com   # existing
VITE_LEGAL_ENTITY=Varcaz                # existing; founder to set registered name
VITE_BUSINESS_ADDRESS=                  # new; footer + legal; hide line if empty
VITE_SITE_URL=https://righthand.pk
```

**`src/config/site.ts` adds:**
- `SALES_WHATSAPP`
- `BUSINESS_ADDRESS`
- `SITE_URL`
- `ctaHref(context: CtaContext): string`

`ctaHref` works like this:
- If `SALES_WHATSAPP` is set, it returns `https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(PREFILL[context])}`.
- Otherwise it returns `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("RightHand demo")}&body=${encodeURIComponent(PREFILL[context])}`.
- A CTA never breaks.
- Never put personal data in the URL. The prefill is static text only.

**Prefills (`PREFILL`):**
- `home`: "Assalam o alaikum. I'm a property dealer in ____. I'd like a RightHand demo."
- `howItWorks`: "Assalam o alaikum. I read how RightHand works. I'm a dealer in ____ and I'd like a demo."
- `features`: "Assalam o alaikum. I saw the RightHand features page. I'm a dealer in ____ and I'd like a demo."
- `onboarding`: "Assalam o alaikum. I'd like to book a RightHand setup visit. I'm a dealer in ____."
- `planSolo`: "Assalam o alaikum. I'm interested in the RightHand Solo plan. I'm a dealer in ____."
- `planOffice`: "Assalam o alaikum. I'm interested in the RightHand Office plan for my office in ____."
- `notFound`: same text as `home`.

**The one CTA:**
- Label: **"WhatsApp us for a free demo"** (`Button`, mint `secondary` pill, `target="_blank" rel="noopener"`).
- Allowed alternate labels, same link:
  - "Start for PKR 5,000" on pricing cards;
  - "Book my setup visit" on /onboarding.
- Microcopy under every primary CTA: "15-min demo · we reply 10:00-23:00, 7 days · Lahore pilot".
- Fallback line, in final CTA bands only: "Prefer email? {CONTACT_EMAIL}" (mailto).
- **No forms, no /contact page, no lead backend.**

**Placement:**
- Navbar pill (desktop).
- Hero.
- One mid-page CTA after the strongest trust block.
- Each pricing card.
- Final band.
- `MobileCtaBar`:
  - one full-width bar, under `md` only;
  - appears after the hero CTA leaves the viewport and hides when the final band is visible;
  - 48 px tall, with safe-area padding;
  - never covers the footer legal links.

## 2. Sitemap

| Route | Page | Prerender key |
|---|---|---|
| `/` | Home one-pager (with `#how`, `#guardrails`, `#pricing`, `#faq` anchors) | `index.html` |
| `/how-it-works` | How it works | `how-it-works` |
| `/features` | Full features catalogue | `features` |
| `/onboarding` | Getting started / setup | `onboarding` |
| `/privacy` | Privacy policy (edited) | existing |
| `/terms` | Terms of use (edited) | existing |
| `/data-deletion` | **New dedicated page** (today it renders PrivacyPolicy) | existing key |
| `*` | 404 page (remove the redirect to `/privacy`) | `404` → CloudFront error page `/404.html` |

- Pricing and FAQ live on home as anchors. There are no separate pages at launch.
- Leave `/l/<code>` listing routes untouched.
- `public/sitemap.xml` lists the 7 real routes.
- `public/robots.txt`: `Allow: /`, plus the sitemap URL.

## 3. Nav and footer

**`SiteNav`:**
- Sticky, dark `#131313`, `righthand-logo-light.svg` (mint), height 64.
- Desktop links:
  - How it works (`/how-it-works`)
  - Features (`/features`)
  - Onboarding (`/onboarding`)
  - Pricing (`/#pricing`)
  - FAQ (`/#faq`)
  - CTA pill "WhatsApp us for a free demo" (short label "Free demo" under `lg`)
- Mobile: logo plus a hamburger (44 px), which opens a full-height dark sheet with the same links and the CTA at the bottom.
- The active link gets mint underline text.

**`SiteFooter`:**
- `righthand-logo-dark.svg` on `neutral-50`.
- Three columns:
  - **Product:** How it works · Features · Onboarding · Pricing · FAQ
  - **Company:** "RightHand is a service run by {LEGAL_ENTITY}" · {BUSINESS_ADDRESS} (hidden if empty) · {CONTACT_EMAIL} (mailto) · "WhatsApp us" (ctaHref home)
  - **Legal:** Privacy policy · Terms of use · Delete your data
- Bottom line:
  > "© 2026 {LEGAL_ENTITY}. Works with the official WhatsApp Business Platform. WhatsApp is a trademark of Meta Platforms, Inc.; RightHand is not affiliated with or endorsed by Meta."
- No WhatsApp or Meta logos anywhere.

## 4. Style and components

**Style:**
- Calls Insight tokens and voice: Poppins body and display font as in the repo, dark sections `#131313` / `#232323` alternating with white / `#f6f6f6`.
- RightHand accent: mint/green `secondary-*` (logo `#CAE5B6`, CI green `#82c441` for positive states).
- Rose `primary-500` is used only for "loss" and warning states (problem cards, "never" panel icons). It is never a CTA colour.
- Copy voice is CI's: plain, written for operators, promising nothing we can't measure.

**Reuse from `src/components/shared`:**
- `Button`
- `Badge` / `StatusChip` (Ready for pilot = green filled; Coming soon = grey outline)
- `OnboardingStepper` or `ProgressSteps` (onboarding, how-it-works)
- `Divider`
- `ScrollToTop`
- `cn`
- `MetricCard`: only for the clearly labelled "Sample report" tiles (no rupee figures, see 6.6)

Do not use `Hero` / `PageHero`; they register app page chrome. Borrow only their dark styling. Do not use charts, tables, sliders or upload.

**New, in `src/components/site/`:**
- `SiteNav`, `SiteFooter`, `MobileCtaBar`
- `MarketingHero` (eyebrow, H1, sub, CTA, text link, trust line, visual slot)
- `Section` (tone: dark | light | muted)
- `CtaButton` (wraps `Button` + `ctaHref` + microcopy)
- `CtaBand`
- `ProblemCard`
- `StepList`
- `FeatureCard` (name ≤ 4 words, one line, status chip)
- `FeatureGroup`
- `GuardrailList`
- `NeverList`
- `PricingCard`
- `PromiseBox`
- `FaqAccordion` (native `<details>`; first item open)
- `ChatMock` (WhatsApp-style bubbles, CSS only, "Illustrative" tag)
- `ControlCardMock` (card text + button chips + Undo)
- `Chip`

**Content files:** typed content in `src/content/site/{home,howItWorks,features,onboarding,faq,pricing}.en.ts`, the same pattern as `src/content/legal/*.en.ts`, so Roman Urdu/Urdu files can be added later.

**Mobile and performance:**
- Design at 360 px with a 16 px gutter; one column, becoming 2-3 at `md`/`lg`.
- H1 ≤ 3 lines; no paragraph over 3 lines on mobile; touch targets ≥ 44 px.
- Mocks are CSS/SVG only (no PNGs); JS stays under 150 KB.
- CSS transitions only; respect `prefers-reduced-motion`.
- Logical properties (`ms-`/`me-`).

---

## 5. Shared copy blocks (defined once, used on several pages)

### 5.1 Pricing block (`#pricing` on home; repeated on /onboarding)

**H2:** Simple monthly price. Every WhatsApp and AI cost included.
**Sub:** No lock-in. No share of your commission. Best for dealers who get 60+ WhatsApp inquiries a month.

**Card: Solo dealer**
- Price: **PKR 15,000** / month
- Line: For a dealer who runs his own phone.
- Bullets:
  - Replies to new buyers on your own WhatsApp Business number
  - One-tap price checks with 10-minute Undo
  - Ask RightHand's WhatsApp number about your stock and chats
  - Past buyers matched when a unit comes back or its price drops
  - In-person setup in Lahore, and staff checking replies daily (10:00-23:00)
- Button: "Start for PKR 5,000" (`planSolo`)

**Card: Office (2-5 people)**, badge "For offices"
- Price: **PKR 25,000** / month
- Line: For an office where a munshi or family member also holds the phone.
- Bullets:
  - Everything in Solo
  - Register the phones of your munshi and staff; their taps count and are recorded
  - Our staff call your munshi first to clear open price checks
  - Munshi-specific routing and wording: Coming soon
- Button: "Start for PKR 5,000" (`planOffice`)

**Strip under the cards (3 chips):**
- "First month PKR 5,000 on either plan"
- "All WhatsApp & AI costs are ours, never billed to you"
- "No lock-in · cancel with one WhatsApp message"

**`PromiseBox`** (mint border):
- Title: **The 3x promise**
- Body: "Every month we show you named buyers and rupees from your own chats. If it's under 3x your fee for 2 months, we call to fix it, or we stop billing."
- Small text: "How we count: a buyer counts as rescued only if you had been silent longer than you usually are (or it was night) and the buyer reached a visit or a warm handoff to you. Commission counts only when you confirm it. During the pilot our staff prepare this report and send it to you on WhatsApp."
- Payment line: "Payment method is arranged at your setup visit." Replace it with "Pay by JazzCash or Easypaisa" once the founder confirms those rails are live.

### 5.2 "Your number will never send" list (`GuardrailList` variant)

**Title:** What your WhatsApp number will never send
- No broadcasts, no bulk or cold messages
- No messages to anyone who hasn't messaged you first
- No messages to your old clients, family, other dealers or your staff
- Nothing after a buyer says STOP or "band karo"

Footnote: "We watch your number's health with Meta and you have an off switch. We don't promise zero risk; we keep your number to replies only."

### 5.3 "What RightHand will never do" (`NeverList`)
- Make or take calls
- Bargain, or talk about final price, token or payment
- Answer NOC, possession, transfer, loan or legal questions
- Invent a price you didn't confirm
- Pretend to be you or a human
- Message your groups, Status or old contacts
- Post on Zameen, OLX or anywhere else

### 5.4 Chat mock A: buyer asks about an unconfirmed unit (the honest case)

Mark it **Illustrative**. Buyer chat on the dealer's number:
- Buyer, 1:12 am: "DHA 6 #12 available hai? Rate kya hai?"
- RightHand: "Assalam o alaikum! Main Malik Estate ka automated assistant hoon. Ji, main owner se confirm karke yahin batata hoon. Aap cash dekh rahe hain ya instalments?"

Inset `ControlCardMock` on RightHand's number:
- "Buyer waiting: #12 DHA 6, 1 kanal, still PKR 1.5 crore?"
- Buttons: [Haan] [Rate badla] [Bik gaya]
- Caption: "One tap answers every buyer waiting on #12. 10-minute Undo."

Dev note: the disclosure line must match the production prompt's actual first-message wording. The backend owner confirms it before publishing.

### 5.5 Chat mock B: price confirmed in the last 2 days

Mark it **Illustrative**:
- Buyer: "#12 ka kya demand hai?"
- RightHand: "Ji, #12 (DHA 6, 1 kanal) ki demand PKR 1.5 crore hai. Visit ke liye kaunsa din theek rahega?"
- Caption: "It says 'demand', never 'final'. The amount must equal one you confirmed."

Do not show a confirmation timestamp in the bubble; that is not enforced yet.

### 5.6 Chat mock C: holding line after 20 minutes (the honest worst case)
- RightHand: "Owner abhi masroof hain, woh khud yahin jawab denge."
- Caption: "If nobody taps within 20 minutes, the buyer is told you'll reply yourself, and the chat becomes yours."

### 5.7 Control card mocks (all Illustrative)
- **Handoff card:**
  - "Ali (…4521): DHA 6, 1 kanal, ~1.6 crore cash, wants a Saturday visit. Asked for a call."
  - Buttons: [Main sambhalta hoon] [Bot continue]
- **Aaj ka din** (sent when you type `aaj`):
  - "Raat ke buyers: 3 · 2 ghante se intezar: 2 · Purane units: #7, #15 · Sab se zyada poochay gaye: #12, #4 (type 'hot')"
- **Buyer matching:**
  - "#12 ka rate kam hua. 4 buyers ne milta julta poocha tha. 'buyers 12' likhein."
  - Then: "Ali (…4521): '1 kanal DHA 6 cash' · 26 Nov [Message ready, tap to send]"
- **Stock update read-back:**
  - Dealer: "DHA 6 10 marla bik gaya"
  - RightHand: "Samjha: #9 DHA 6, 10 marla, sold. [Theek hai] [Ghalat]"

---

## 6. Home `/` (one-pager)

**Purpose:** convert a busy Lahore dealer into a WhatsApp conversation. Answer "will it embarrass me / step into my deals / cost me" before he leaves.

**SEO:**
- Title: "RightHand: WhatsApp assistant for property dealers in Pakistan"
- Description: "Replies to new buyers on your own WhatsApp number when you're busy, quotes only prices you confirmed, and hands every deal back to you. Managed by Varcaz staff. First month PKR 5,000."

### 6.1 Hero (`MarketingHero`, dark)
- **Eyebrow:** For property dealers · Pilot open in Lahore
- **H1:** Koi buyer bina jawab ke na jaye.
- **H1 English line** (large, sub-H1 weight): No buyer left without an answer, even when you're on site, on a call or asleep.
- **Sub:** RightHand replies to new buyers on your own WhatsApp Business number when you can't, and only quotes prices you've confirmed. Real Varcaz staff set it up with you and check its work.
- **CTA:** [WhatsApp us for a free demo] (`home`)
- **Text link:** See how it works ↓ (to `#how`)
- **Trust line:** First month PKR 5,000 · No lock-in · All WhatsApp & AI costs on us
- **Visual:** Chat mock A (5.4) with the control-card inset.

### 6.2 Risk-reversal strip (light, 3 chips)
- "3x its fee, shown monthly by name, or we stop billing"
- "Pehla mahina sirf PKR 5,000"
- "Best for 60+ WhatsApp inquiries a month"

### 6.3 Problem (`Section` muted, 3 `ProblemCard`s with rose icons)

**H2:** Stop losing buyers to the dealer who replied first.
**Sub:** The same plot is posted by 3-6 dealers. The first one who replies usually gets the visit.

1. **Raat ko message, subah tak buyer gaya.** Buyers write at night, on Sundays, while you're on site or on another call. By the time you reply, they've spoken to someone else.
2. **Rate aap ke dimagh mein hai.** Prices and availability change in your calls and dealer groups. Nobody else can answer safely, and quoting a sold plot costs you credibility.
3. **"Socha ke batata hoon"... aur phir kuch nahin.** When a price drops or a unit comes back, nobody remembers which past buyers wanted it.

### 6.4 How it works, 3 steps (`#how`, `StepList`, light)

**H2:** Set up in one visit. Then just keep using WhatsApp.

1. **We connect your number, from your phone.** A "Connect WhatsApp" link arrives in your WhatsApp Business app. You tap it, log in to Facebook, and confirm. There's no QR code, and our staff do it with you in person.
2. **It replies only if you haven't.**
   - By day it waits for you first: 6 minutes by default, and you can set 1 to 15.
   - If you type, it stays silent and the chat is yours.
   - At night it greets and qualifies new buyers within seconds.
3. **You confirm the truth with one tap.**
   - If a buyer asks about a unit you haven't confirmed in the last 2 days, RightHand's own number sends you a card: [Haan] [Rate badla] [Bik gaya].
   - One tap answers every buyer waiting on that unit.

Link: "Full walkthrough →" `/how-it-works`

### 6.5 Guardrails = trust (`#guardrails`, dark)

**H2:** It never invents a price.
**Sub:** Silence costs you a buyer. A wrong price costs you your name. RightHand is built so it can't quote one.

`GuardrailList`:
- Every amount it sends must equal a demand you confirmed in the last 2 days. If not, it says "Ji, main owner se confirm karke yahin batata hoon" and asks you.
- It says "demand", never "final".
- It never bargains, and never discusses payment, token, NOC, possession, transfer, loans or legal matters. Those come straight to you.
- It answers new contacts only. Chats with your old clients, family, other dealers and staff stay yours for good.
- Its first message says it's your automated assistant.
- Any buyer can reply STOP or "band karo", and it never messages them again.

Then:
- Side by side: Chat mock B (5.5) and Chat mock C (5.6), the honest worst case.
- Block 5.2 "What your WhatsApp number will never send".
- **CTA** (`home`).

### 6.6 What you get on your phone (light, 3 cards with mocks)

**H2:** Your right hand, on one extra WhatsApp number.
**Sub:** You save one RightHand number. It messages only you and the staff phones you register. No app to learn.

1. **When a buyer needs you, you get the summary.** Bargaining, a call request, anger or "kisi insaan se baat karni hai" hands the chat to you with a one-line card. (Handoff mock, 5.7)
2. **Your day, in one message.** Type `aaj`: buyers who wrote overnight, buyers waiting on you for over 2 hours, and units going stale. (Aaj mock)
3. **Past buyers, brought back.** When a unit comes back or its price drops, RightHand tells you how many past buyers wanted something like it. It gives you ready messages to tap and send yourself. (Matching mock)

One line: "Voice notes, the automatic morning card and follow-up reminders are coming soon." Link: "All features, ready and coming →" `/features`

### 6.7 Managed by people (muted)

**H2:** Not just software. A team that runs it with you.
- **In-person setup in Lahore.** About 2.5 hours at your office, with your munshi.
- **Daily checks.** During the pilot, Varcaz staff review RightHand's replies every day, 10:00-23:00, 7 days a week.
- **You stay in control.** An off switch for the bot, any chat handed back to you, and your reply delay set by you.

Small honest line:
> "RightHand is run by {LEGAL_ENTITY}, the team behind Calls Insight. We're starting with a small pilot group of Lahore dealers, so seats are limited."

Optional founder line, if supplied: "Talk to {FOUNDER_NAME} directly: {SALES_WHATSAPP formatted}".

### 6.8 Pricing (`#pricing`)

Block 5.1.

### 6.9 FAQ (`#faq`, `FaqAccordion`, 8 items; also emitted as FAQPage JSON-LD)

1. **Will it reply to my old clients, family or other dealers?** No. It answers new contacts only. Anyone you've chatted with before, your saved contacts and your staff phones stay yours for good. If you or your munshi send even one message in a chat, that chat is yours.
2. **What if it quotes a wrong price?** It can't send an amount you didn't confirm in the last 2 days. Any other figure is blocked, and it says it will confirm with you. If you tap the wrong button, you have 10 minutes to Undo.
3. **Will my number get banned or charged?** Your number only replies to people who messaged you first. No broadcasts, no cold messages. We watch your number's health with Meta, and all WhatsApp and AI costs are ours. No service can promise zero risk, so we keep your number to replies only.
4. **Do I keep my phone, app and chats?** Yes. You keep using the WhatsApp Business app on your phone and see every message. If you use regular WhatsApp today, we move you to the Business app on the same number at setup. We check your broadcast lists and linked devices with you before connecting.
5. **Will buyers know it's a bot?** Yes. Its first message says it's your automated assistant. It writes in your tone, but never pretends to be you, and hands over the moment a buyer wants a person.
6. **Does it understand voice notes?** Not yet. Coming soon. Today a buyer's voice note comes straight to you, and you send stock updates by typing or forwarding.
7. **What's the contract?** No lock-in. Pay monthly; stop with one WhatsApp message. We never take a share of your commission.
8. **Is it only for property dealers?** For now, yes, and only in Lahore during the pilot. Other businesses come later.

Below: "Your data: encrypted, never sold, deleted when you ask. Read our [Privacy policy] and [how to delete your data]."

### 6.10 Final CTA band (`CtaBand`, dark)
- **H2:** Your next buyer is messaging tonight. Who will reply?
- **Body:** Send us a WhatsApp. We'll show you RightHand in 15 minutes, check it fits, then visit your office and set it up in one sitting. *Pehla mahina sirf PKR 5,000.*
- **CTA** (`home`) plus microcopy.
- "Prefer email? {CONTACT_EMAIL}"

---

## 7. `/how-it-works`

**Purpose:** walk the full loop so a skeptical dealer can picture his first night, including the honest worst case.

**SEO:**
- Title: "How RightHand works | RightHand"
- Description: "From a buyer's first message to your handoff: replies only when you haven't, one-tap price checks, and guardrails that stop wrong quotes."

### 7.1 Hero
- Eyebrow: How it works
- H1: Your munshi that never sleeps, and never quotes a wrong price.
- Sub: From a buyer's first message to the moment the deal is back in your hands.
- CTA (`howItWorks`)

### 7.2 The loop (`StepList`, 6 numbered steps, each with a mock)
1. **A new buyer writes to your number.** Several quick messages get one reply, not five. Contacts you've chatted with before are skipped completely.
2. **RightHand waits for you first.**
   - By day it waits your set delay (default 6 minutes, 1-15).
   - If you or your munshi type, it sends nothing.
   - At night it replies about 15 seconds after the buyer's last message.
3. **It qualifies, one question at a time.** Area, size, budget, cash or instalments, timeline, visit day. It writes in your tone (learned from your own past replies) and remembers the recent conversation, so "kitne ka?" makes sense.
4. **It quotes only what you confirmed.**
   - Confirmed in the last 2 days: it gives the demand. (Mock B)
   - Not confirmed: it tells the buyer it's checking with you, and you and your registered phones get a one-tap card. (Mock A)
   - The first tap wins and answers every buyer waiting on that unit.
   - No tap in 20 minutes: the buyer is told you'll reply yourself, and the chat is yours. (Mock C)
   - At night this card reaches your phone too; if you're asleep, the 20-minute line goes to the buyer.
5. **Deal talk comes to you.** Bargaining, a call request, anger, asking for a person, a photo or voice note without text, or a 9th message in a day: the buyer hears "{you} will reply here personally", and you get the handoff card with [Main sambhalta hoon] / [Bot continue].
6. **Every month: what it earned you.** Our staff send you named buyers and rupees from your own chats, counted strictly. Label: "Prepared by our staff during the pilot. The automatic report is coming soon."

### 7.3 "You type, it steps back" (muted)

**H2:** Every chat has one owner, and it's you when you want it.
- **Bot:** a new buyer RightHand is helping.
- **Yours:** any chat you or your munshi wrote in. It stays yours until 7 quiet days pass, or until you hand it back.
- **Off:** turn RightHand off for your whole business, any time.

### 7.4 Mid CTA (`howItWorks`)

### 7.5 Never panel

Block 5.3, plus block 5.2.

### 7.6 Limits we tell you upfront (`Section` light, plain list)

**H2:** Limits, stated plainly.
- Up to 8 replies per buyer a day; then the chat comes to you. If you tap [Bot continue] on a chat that hit this limit, its next message still comes to you until the day resets.
- Up to about 950 replies a month per business, inside WhatsApp's free allowance. If a very busy month reaches it, RightHand goes quiet and you answer as normal. Our staff tell you when you're close.
- Up to 5 new price checks a day. After that, the buyer is told you'll confirm, and the chat waits for you.
- Voice notes are not understood yet (coming soon).

Dev note: the last-but-one bullet reflects today's code. If the "6th check goes to staff" item is built before launch, change it to "...after that, our staff follow up with you."

### 7.7 FAQ (3)
- **What if I reply at the same time as the bot?** If your message arrives during the wait, RightHand sends nothing.
- **Can my munshi answer the cards?** Yes. Register his phone, and his taps count and are recorded by the last 4 digits of his number. He sees buyer numbers masked.
- **What does the buyer see after 20 minutes with no tap?** "Owner abhi masroof hain, woh khud yahin jawab denge." The chat then waits for you.

### 7.8 Final CTA band

Same as 6.10, with prefill `howItWorks`.

---

## 8. `/features` (complete honest catalogue)

**Purpose:** record every capability and decision, with honest status. This is the trust page for careful buyers and Meta reviewers.

**SEO:**
- Title: "Features | RightHand"
- Description: "Every RightHand feature, ready for pilot and coming soon: buyer replies, one-tap price checks, your WhatsApp assistant, buyer matching, number safety and data."

### 8.1 Hero
- H1: Everything RightHand does, and what's coming next.
- Sub: Each item is marked **Ready for pilot** (built, going live with our Lahore pilot) or **Coming soon** (planned, not built yet). We'd rather you know now than find out at setup.
- CTA (`features`)

### 8.2 Anchor chips

For your buyers · On your phone · Managed service · Your number & data. Plain anchor links; no JS needed.

Within each group, "Ready for pilot" cards come first, then "Coming soon" cards. Each card has a name, one line and a chip.

### 8.3 For your buyers

**Ready for pilot:**

| Name | Line |
|---|---|
| Replies when you haven't | New buyers get a reply in Roman Urdu or English, only if you haven't answered. |
| Waits for you by day | 09:30-23:00 it waits your delay (default 6 min, set 1-15). If you type, it stays silent. |
| Quick at night | 23:00-09:30 it greets and qualifies about 15 seconds after the buyer's last message. |
| One reply per burst | Five quick messages from a buyer get one answer. |
| Remembers the chat | Reads the recent messages and any quoted message, so follow-ups make sense. |
| One question at a time | Area, size, budget, cash or instalments, timeline, visit day. |
| Writes like you | Learns your tone from up to 12 of your own typed replies, personal details removed. |
| "Demand", never "final" | Quotes only units you confirmed in the last 2 days, always as your demand. |
| No invented amounts | Any amount not matching a confirmed demand is rewritten; if it still doesn't match, the buyer hears "confirm karke batata hoon" and you're alerted. |
| "Let me confirm" that comes back | Unconfirmed unit: buyer told you're checking, you get a one-tap card, and your answer reaches every waiting buyer. |
| 20-minute holding line | No tap in 20 minutes: buyer told you'll reply yourself, and the chat is yours. |
| Never negotiates | No bargaining, payment, token, NOC, possession, transfer, loan or legal answers. |
| Hands over at the right moment | Bargaining, anger, call requests, asking for a person, or media without text: the chat comes to you. |
| 8 replies a day per buyer | The 9th message hands the chat to you. Keeps costs and loops in check. |
| Says it's automated | Its first message tells the buyer it's your automated assistant. |
| STOP means stop | "STOP", "band karo", "unsubscribe": no more messages, the buyer's number removed, and the stop remembered. |
| Leaves your people alone | Old chats, saved contacts and staff phones are never answered by the bot. |
| Promises only what happens | It never promises a callback or visit the system won't keep. If it fails, it sends nothing. |

**Coming soon:**

| Name | Line |
|---|---|
| Learns your reply speed | Delay that follows how fast you usually reply, and an "on site" mode. |
| Buyer voice notes | Understand buyers' voice notes to qualify them. Today they come to you. |
| Price modes | Choose "rate batao", "range batao" or "rate call pe". |
| Co-broked wording | "Demand suni hai, visit se pehle confirm" for units that aren't yours. |
| Private quotes stay private | A price you gave one buyer is never shown to another. |
| Plot and block checks | The same no-invention check for plot numbers and blocks. |
| Visit slot offer | A visit slot offered with the holding line. |
| 21:00 waiting-buyer list | Up to 10 waiting buyers each evening, messages ready to send. |

### 8.4 On your phone (RightHand's WhatsApp number)

Intro line: "You save one RightHand number. It messages only you and the phones you register. Type or tap; there's no app."

**Ready for pilot:**

| Name | Line |
|---|---|
| Stock updates in your words | Type or forward: "DHA 6 10 marla bik gaya", "#12 ka rate 1.45 crore". |
| Read-back, then one tap | It repeats what it understood; nothing changes until you tap [Theek hai]. [Ghalat] drops it. |
| Numbers read by rules | "Dedh crore", "150 lac", "1.5 cr" all read the same. A figure it can't read changes nothing. |
| Set a demand directly | `price 12 1.45 crore` |
| Ask about your business | "DHA 6 mein kya hai?", "12 number ka kya scene hai?" Answers come only from your listings, recent chats and facts, with numbers masked. |
| Aaj ka din | Type `aaj`: overnight buyers, buyers waiting over 2 hours, stale units, most-asked units. |
| One-tap truth | "Buyer waiting: #12 still PKR 1.5 crore?" [Haan] [Rate badla] [Bik gaya]. First tap wins, for every waiting buyer. |
| A calm phone | At most 5 new price checks a day. |
| 10-minute Undo | Undo any confirmation, rate change, sold tap or stock update; replies not yet sent are cancelled. |
| Hot list | Type `hot`: up to 8 units buyers asked about most in 3 days. [Sab theek] confirms all; [Badlo] to send changes. |
| Buyer matching | When a unit is added, comes back or drops in price, you see how many past buyers wanted something similar. |
| Ready messages you send | `buyers 12`: up to 5 past buyers, each with a ready message to tap and send yourself. Nothing is sent for you. |
| Matching limits | A buyer is suggested once per unit and at most once a week. |
| Handoff card | "Ali (…4521): DHA 6, 1 kanal, ~1.6 cr cash, Sat visit" with [Main sambhalta hoon] / [Bot continue]. |
| Munshi and staff phones | Register several phones. Every tap is recorded by the phone's last 4 digits; staff see buyer numbers masked. |
| Business facts | Up to 40 short facts (office, hours, documents, areas) learned from your chats, editable by our team. |

**Coming soon:**

| Name | Line |
|---|---|
| Voice-note stock updates | Send updates as voice notes, with an hourly read-back card. Today, type or forward. |
| Morning card at 09:30 | Aaj ka din and the hot list arriving by themselves. Today, type `aaj` or `hot`. |
| "Ali ko kya bola tha?" | Everything you said to a buyer, plus who confirmed each fact and when. |
| Promise reminders | Reminders for "kal pics bhejta hoon". |
| Visit reminders | Reminders before a buyer's visit. |
| More card options | Snooze, [Pata karta hoon], and "for everyone or just this buyer". |
| Munshi routing | Cards routed and worded for your munshi. |
| Co-broker fill | Match your buyers with other dealers' stock. |
| Deal tracker | Track deals and commission owed to you. |
| Monthly value report | The 3x report, automatic. During the pilot our staff prepare it. |

Mid CTA after this group (`features`).

### 8.5 Managed service

**Ready for pilot:**
- **Off switch:** turn the bot off for your business any time.
- **Hand a chat back:** our team or the portal returns a chat to the bot.
- **Your reply delay:** set 1-15 minutes.
- **Setup and history import:** we connect your number and import your past chats, so RightHand learns your stock, tone and business facts.

**Service (people, not code):**
- **In-person setup:** about 2.5 hours in Lahore.
- **Daily reply checks:** Varcaz staff, 10:00-23:00, 7 days.
- **Monthly value report:** named buyers and rupees, sent on WhatsApp.

**Coming soon:**
- Staff follow-up when the day's 5 price checks are used up.

### 8.6 Your number & data

**Ready for pilot:**

| Name | Line |
|---|---|
| Keep your app | Your WhatsApp Business app and number keep working; you still see every message. |
| Connect from your phone | Tap a link in your WhatsApp Business app, log in to Facebook, confirm. No QR code. The link works once and expires in 15 minutes. |
| Replies only | Your number only replies to people who messaged first. Anything proactive comes from RightHand's own number, to you. |
| Free-allowance budget | Up to about 950 replies a month per business, inside WhatsApp's free allowance. All costs are ours. |
| Encrypted storage | Your data is stored encrypted on AWS. Your WhatsApp access key is kept as an encrypted secret and deleted when you disconnect. |
| Personal details stripped | Phone numbers, emails, CNICs, IBANs and card numbers are removed from stored chat text. |
| Masked and logged | Our staff see masked buyer numbers, and every staff access to your account is logged. |
| Kept until you ask | We keep your chats and records (WhatsApp can't resend history), and delete them when you ask. |

Links: [Privacy policy] · [Delete your data]

Dev note: keep the "Personal details stripped" card only after the backend owner confirms `redact.py` covers stored chat text, not just AI inputs. If unconfirmed, remove the card.

### 8.7 Final CTA band (`features`)

---

## 9. `/onboarding`

**Purpose:** remove setup fear (Facebook, app, time), screen fit, and show the first 30 days.

**SEO:**
- Title: "Getting started | RightHand"
- Description: "A 15-minute demo, a 2.5-hour in-person setup in Lahore, a phone-only WhatsApp connect, and a first month for PKR 5,000."

### 9.1 Hero
- H1: Set up in one visit. Then just keep using WhatsApp.
- Sub: We come to your office in Lahore. First month PKR 5,000.
- CTA label "Book my setup visit" (`onboarding`)

### 9.2 Fit check (mint-bordered box)

**H2:** Is RightHand right for you?
- ✓ You're a property dealer in Lahore.
- ✓ You get 60+ WhatsApp inquiries a month on one number.
- ✓ Buyers often message when you're on site, on calls or asleep.
- If you get fewer inquiries, we'll tell you honestly on the demo that it may not pay for itself yet.

### 9.3 Stepper (`OnboardingStepper`)
1. **15-minute WhatsApp demo.** We show you real cards and chats, and check your inquiry volume and setup.
2. **Setup visit, about 2.5 hours, at your office:**
   - Connect your number: a link in your WhatsApp Business app, Facebook login, confirm. No QR code.
   - Import your past chats, so RightHand learns your stock, tone and office facts.
   - Draft your stock from your chats and your Zameen/OLX listings, marked yours or co-broked.
   - Set your daytime reply delay.
   - Register your munshi's and staff phones; meet your munshi.
   - Learn three habits: forward or type stock changes, tap the cards, and type `aaj` for your day.
3. **First 30 days.** Our staff review replies daily (10:00-23:00). If a reply is wrong, we pause the bot and fix it with you.
4. **Month-end review.** Named buyers and rupees from your own chats, against the 3x line. You decide whether to continue.

### 9.4 "What you'll need" (checklist)
- Your phone with the **WhatsApp Business app** on your business number. On regular WhatsApp? We'll switch you on the same number.
- A **Facebook login** on that phone. Don't have one? We help you on the visit.
- Your current stock list, or your Zameen/OLX listings.
- About 2.5 hours, ideally with your munshi present.
- A few seconds a day to tap cards.

### 9.5 "What stays the same"

Your number. Your app. Your chats and contacts. Your existing clients, who RightHand never messages.

Note: "Before connecting, we check how you use broadcast lists and linked devices, and tell you about anything that changes."

### 9.6 Mid CTA (`onboarding`)

### 9.7 Pricing

Block 5.1.

### 9.8 Onboarding FAQ (5)
1. **Do I really need Facebook?** Yes. WhatsApp's official connection requires a Facebook login on your phone, once. We help you create or recover one on the visit.
2. **Can I disconnect?** Yes, any time. Disconnecting removes our access and stops all replies. Your number and app carry on as before.
3. **I change phones or my munshi changes.** Tell us and we update the registered phones. Moving to a different business number means connecting again.
4. **What about voice notes?** Coming soon. For now, type or forward stock changes. That's one of the habits we teach.
5. **How do I cancel?** Send us one WhatsApp message. No lock-in, no fees for leaving.

### 9.9 Final CTA band (`onboarding`)

---

## 10. 404
- H1: This page isn't here.
- Body: Let's get you back.
- Links: [Home] [How it works]
- CTA (`notFound`)
- Prerendered as `404.html`.

---

## 11. Legal pages (Template B: `LegalDocumentPage` with `SiteNav` and `SiteFooter`, no CTA band)

Bump "Last updated" to the publish date on all three. Add a small "← Back to RightHand" link at the top.

### 11.1 `/data-deletion` (new)

**Files:**
- New `src/pages/legal/DataDeletion.tsx`
- New `src/content/legal/data-deletion.en.ts`
- In `AppRoutes.tsx`, route `/data-deletion` to it (not PrivacyPolicy).

**SEO:**
- Title: "Delete your data | RightHand"
- Description: "How buyers and businesses can ask RightHand to delete their data, what is deleted, and how long it takes."

**Copy:**
- **H1:** Delete your data
- **Intro:** RightHand is a service run by {LEGAL_ENTITY}. You can ask us to delete your data at any time. Deletion is handled by our team; there's no self-service button yet.

**If you are a buyer who messaged a business using RightHand:**
- **Quickest:** reply **STOP** or **"band karo"** in that chat. RightHand stops messaging you and deletes your phone number and the record of what you were looking for. We keep only a note, without your number, that you opted out, so you're never messaged again.
- **To delete everything:** email {CONTACT_EMAIL} with the subject "Delete my data", from or mentioning the WhatsApp number you used. We may send a one-time confirmation message to that number to check it's yours.

**If you are a business using RightHand:**
- Email {CONTACT_EMAIL} from your account email, or message us on WhatsApp from your registered owner number, saying "Delete my business data".
- We confirm the request with the account owner before deleting.
- We disconnect your number and delete your account, listings, chats, imported history, audio, settings and staff phones.

**What we keep:** records we must keep for security or law, such as staff access logs (kept 1 year) and billing records, then delete them.

**What we can't delete:** messages already on your phone and your buyers' phones in WhatsApp, which WhatsApp controls.

**How long:** we confirm your request within 3 working days and complete deletion within 30 days.

**Questions:** {CONTACT_EMAIL}

**Publish blocker:** a written manual staff procedure covering DynamoDB, S3 including archived history, and audit records must exist before this page goes live. The founder confirms the 30-day and 3-day figures, and confirms whether billing records are kept.

### 11.2 `/privacy` edits (`privacy.en.ts`)

1. **Who we are:** RightHand is a managed WhatsApp assistant for property dealers in Pakistan, run by {LEGAL_ENTITY}: software plus Varcaz staff who operate it. Remove 360 tours and listing pages, and "businesses of every kind".
2. **What we collect from businesses:** add:
   - messages and imported chat history (up to 6 months at connect);
   - the business's own replies sent from its phone, used to update listings and learn its tone (up to 12 redacted lines);
   - text, forwards and (when enabled) voice notes sent to RightHand's number;
   - registered staff phone numbers;
   - taps and confirmations with times, and a log of every price sent with its confirmation.
3. **What we collect from buyers:** messages, name and number, and a record of what they're looking for, which is deleted on opt-out. Remove tour and view tracking.
4. **How we use it:** replace the weekly roll-call text with: "When a buyer asks about a unit whose details are old, we send the business a one-tap check." Replace "send you matching listings" with: "We suggest matching past buyers to the business; the business decides whether to message them. RightHand never messages a buyer from the business number on its own initiative."
5. **The assistant:**
   - it says in its first message that it is automated, and never claims to be human;
   - by day it replies only after the business has had a few minutes;
   - it states prices only as the business's demand;
   - it hands over on bargaining, a request for a person, or after 8 replies a day.
   - Keep the AI-provider text.
6. **Voice notes (new):** "When enabled, voice notes may be converted to text by a speech-recognition service to update listings and understand buyers; audio is kept so staff can check figures." Name the provider when chosen.
7. **Our staff (new):**
   - Varcaz staff review conversations to run the service: they sample replies, check figures and call the business or its munshi;
   - staff tools mask phone numbers, and every access is logged.
   - Remove any claim that staff can't see chats.
8. **Sharing:** add the business's registered staff (masked buyer numbers) and the speech provider when chosen.
9. **Retention:** replace the "30 days after leaving" text with:
   - "We keep business and chat data, including imported history, audio and records, while the business has an account and until it asks us to delete it."
   - "When a buyer opts out we delete their number and requirements record and keep a note without the number."
   - "Staff access logs are kept 1 year."
   - The founder states what happens when a business leaves without asking.
10. **Your choices:** STOP or "band karo", and what happens.
11. **Deletion:** a short paragraph linking to /data-deletion.
12. **Redaction claim:** keep the CNIC/card/IBAN removal claim only if `redact.py` covers stored text.

### 11.3 `/terms` edits (`terms.en.ts`)

1. **Fees:** replace the Meta-fees pass-through text with:
   - PKR 15,000/month solo and PKR 25,000/month office; first month PKR 5,000; payment method arranged at onboarding; no lock-in; no commission share.
   - "All WhatsApp (Meta), AI and hosting costs are included and are never charged to you."
   - The 3x promise, using the exact wording from rule 0.6.
2. **Service:** a managed service of software plus Varcaz staff, for property dealers. Remove 360 tours and listing pages.
3. **Connection and consent (new).** The business:
   - authorises connecting its existing WhatsApp Business app number through Meta's official signup;
   - authorises importing up to 6 months of chats;
   - authorises reading incoming messages and its own replies;
   - confirms it has the right to share its customers' chats.
   - It can disconnect any time, which removes access and stops replies. The assistant answers new contacts only.
4. **No spam:** from the business number, only replies to people who messaged first; no broadcasts or cold messages. Matching suggestions go only to the owner. Opt-outs are honoured permanently.
5. **Business responsibilities:** tap to confirm prices when asked; register staff phones; keep listings current.
6. **Assistant:** prices are quoted as "demand", never final. It does not negotiate, take token money, or answer legal, NOC, possession, transfer or loan questions. It may make mistakes; Undo is available for 10 minutes.
7. **Ending:** deletion on request within 30 days (matching 11.1).
8. **Third parties:** the non-affiliation line from the footer; the speech provider when chosen.

---

## 12. SEO and prerender

**`scripts/prerender.mjs`:**
- Change `ROUTES` to `{ route: { title, description, canonical, ogImage } }`.
- Replace `<title>`, `meta[name=description]`, `link[rel=canonical]` (`https://righthand.pk/<route>`), and the og/twitter title, description and image.
- Keys:
  - `""` → `index.html`
  - `how-it-works`, `features`, `onboarding`, `privacy`, `terms`, `data-deletion`, `404`
- Use the titles and descriptions above.
- Privacy description: "How RightHand collects, uses and protects business and buyer data." Terms description: "The terms for using RightHand, a managed WhatsApp assistant by {LEGAL_ENTITY}."

**Other wiring:**
- `entry-server.tsx` renders all routes via `StaticRouter`; keep `hydrateRoot`.
- `<html lang="en">`; `theme-color` `#131313`.
- OG image `public/og.png`, 1200×630: the mint logo on `#131313` with the line "Koi buyer bina jawab ke na jaye."
- JSON-LD:
  - `Organization` on all pages (name RightHand, `parentOrganization` {LEGAL_ENTITY}, url, email, address if set, logo);
  - `FAQPage` on home, built from the 6.9 items.

**S3/CloudFront:** each route is uploaded as key `<route>` with `text/html`. The error page is `/404.html`. Remove the catch-all redirect.

## 13. Acceptance checklist
- [ ] Every CTA uses `ctaHref` and falls back to mailto when `VITE_SALES_WHATSAPP` is empty.
- [ ] No "Live", "QR", "never miss", "24/7", "zero risk", "final" or "auto-deleted" in built HTML. Grep the dist output.
- [ ] Every mock carries the "Illustrative" tag. No rupee value tables, testimonials, logos or counts.
- [ ] Every Coming soon item in sections 6-9 matches spec 0009 Remaining.
- [ ] `/data-deletion` renders its own content. Privacy and terms edits are applied, with dates bumped.
- [ ] Footer shows legal name, email, the three legal links and the non-affiliation line on every page.
- [ ] Layout at 360 px: no horizontal scroll, H1 ≤ 3 lines, mobile bar doesn't cover the footer.
- [ ] Lighthouse SEO ≥ 95; JS < 150 KB.

## 14. Founder blockers (resolve before publishing)
1. `VITE_SALES_WHATSAPP` number, and who answers it 10:00-23:00. Optionally a founder name for section 6.7.
2. Registered legal entity name, postal address, and contact email (`contact@varcaz.com` or `@righthand.pk`). It must match the Meta app and Business Manager.
3. **Data retention:** what happens when a business leaves without asking, the deletion timeline (30 days / 3-day acknowledgement), and a written manual deletion procedure. Note that the raw history bucket has a 90-day lifecycle (decisions 2026-11-27), which conflicts with "kept long-term". Reconcile it.
4. **Office plan:** confirm the honest differentiators (more registered phones, staff call the munshi first). Today there is no extra built feature over Solo. Alternative: sell Solo only during the pilot.
5. **Payment rails:** JazzCash/Easypaisa live or not. The copy says "arranged at setup" until confirmed.
6. **`redact.py` scope:** stored text or only AI inputs. This decides the "Personal details stripped" card and the privacy claim.
7. **Speech provider:** needed for the privacy and terms text when voice ships.
8. **Exact first-message disclosure wording** from the production prompt, so the 5.4 mock matches it.
9. **The 6th daily price check:** today the buyer is told an answer is coming but no check is sent. Either build "goes to staff" before launch or keep the 7.6 limit wording.
10. **Gate 0 results** (buttons under coexistence, broadcast lists, linked devices). Adjust FAQ 4 and 9.5 if anything changes for the dealer.

Sources: `H:\Varcaz-Dealers\Varcaz-Dealers-Backend\docs\specs\0009-righthand-phase-1.md` (F2/F3/F4/F5 Built and Remaining), `H:\Varcaz-Dealers\Varcaz-Dealers-Backend\docs\specs\0004-listing-intelligence.md` (history import built), `H:\Varcaz-Dealers\Varcaz-Dealers-Backend\docs\decisions.md`, `H:\Varcaz-Dealers\Varcaz-Dealers-Customer-Frontend\.env.example`, `H:\Varcaz-Dealers\Varcaz-Dealers-Customer-Frontend\src\config\site.ts`, `H:\Varcaz-Dealers\Varcaz-Dealers-Customer-Frontend\src\components\shared\`.