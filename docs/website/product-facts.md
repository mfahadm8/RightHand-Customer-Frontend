# RightHand product facts (truth sheet for website copy)

Status: 2026-11-29. Read this before writing any line of public copy. If a claim is not in section 2, it does not go on the site, or it goes only under "Coming soon".

Sources, in order of authority:
1. Backend spec `H:\Varcaz-Dealers\Varcaz-Dealers-Backend\docs\specs\0009-righthand-phase-1.md`: the **Built** and **Remaining** notes under F2-F5 decide what is built.
2. Backend `docs\decisions.md` (2026-11-28 and 2026-11-29 rows).
3. Production code where wording matters: `src\varcaz\prompts\assistant_v7.md`, `domain\handoff.py`, `domain\one_tap.py`, `domain\optout.py`.
4. Backend spec 0008 (connect from the phone).
5. Website spec `docs\specs\0001-public-website.md` (ground rules, section 0) and the v1 copy in `src\content\site\*.ts`.

The research doc `docs\research\2026-11-28-feasibility-recommendation.md` ("never state a price", PKR 7,000) was **rejected** by spec 0009. Never use it as a source for claims or prices.

---

## 1. Status words

- **Ready for pilot**: built in code. Nothing is live for customers yet. Meta approval and the Lahore pilot come first.
- **Coming soon**: planned in spec 0009, not built.
- **Never write** "live", "live now", "trusted by", or any number of customers.

---

## 2. Built: you can claim these (Ready for pilot)

Each line gives the exact behaviour. Don't round it up.

### 2.1 Replies to buyers on the dealer's own number

| Claim | Exact behaviour | Don't say |
|---|---|---|
| Answers on his own WhatsApp Business number | The dealer keeps his number and the WhatsApp Business app on his phone. He still sees every message. | "new number", "switch apps" (except: regular WhatsApp users move to the Business app on the same number) |
| Replies only when he hasn't | By day (09:30-23:00 Pakistan time) it waits the dealer's reply delay first: **6 minutes by default, he can set 1-15**. One fixed value per business. | "learns how fast you reply" (not built) |
| Steps back when he replies | If he (or anyone on his phone) writes in the chat during the wait, the bot sends nothing. Any message he writes makes that chat his until 7 quiet days pass or it is handed back. | "pauses for 12 hours" (old rule) |
| Quick at night | 23:00-09:30 it replies about 15 seconds after the buyer's last message. | "24/7", "instant price at night" |
| One reply per burst | Several quick messages get one reply. | |
| New buyers only | Chats he already wrote in (history), saved contacts and registered staff phones are his for good. The bot never answers them. | |
| Qualifies, one question at a time | Area, size, budget, cash or instalments, timeline, visit day. Never two questions in one message. | "books visits" (it never books or promises a visit) |
| Writes like him | Tone from up to 12 of his own typed replies (personal details removed). Tone only, never facts or prices from them. | "clones you", "pretends to be you" |
| Remembers the chat | Recent messages and the quoted message go into each reply. | "remembers everything a buyer ever said" |
| **8 replies per buyer per day** | Up to 8 bot replies per buyer per 24 h. The 9th message gets the handoff line and the chat goes to the dealer. | |
| Says it is automated | It introduces itself as the business's assistant, and when asked "bot ho?" it says plainly it is an automated assistant. Never claims to be human. | "nobody will know it's a bot" |
| STOP means stop | A whole message "STOP" or "band karo" (and similar) opts the buyer out for good. | |
| Language | Replies in the buyer's language: English, Roman Urdu or Urdu script. | |

### 2.2 Quotes only confirmed demand

| Claim | Exact behaviour |
|---|---|
| Quotes only what he confirmed | A price goes to a buyer only if the unit is live and the dealer confirmed it **in the last 2 days**. It is given as "demand", with when it was confirmed and "token se pehle tak" (the prompt asks for the time; the amount is enforced, the time is not). |
| "Demand", never "final" | It never calls a price final, fixed or last. |
| Can't invent an amount | Every money amount in a reply must equal a confirmed demand. If not, it rewrites once. If it still doesn't match, the buyer gets "Ji, main owner se confirm karke yahin batata hoon." and the business is alerted. |
| Honest "let me confirm" | Unit not confirmed in 2 days: the buyer hears it is being confirmed and the answer will come in this chat. No figure. |
| Never negotiates | No bargaining, payment or bank details, NOC, possession, transfer, loan or legal answers. "{Business} will handle that personally." |

Plot numbers and blocks are **not** checked by the same rule yet (amounts only). Don't claim "never gets a plot number wrong".

### 2.3 One-tap confirm asks (to the dealer, on RightHand's own number)

- When a buyer asks price or availability ("kitne ka", "available", "hai?", "milega") about a unit not confirmed in 2 days, every registered phone gets: **"Buyer waiting: #12 <unit> still PKR 1.5 crore?" [Haan] [Rate badla] [Bik gaya]**.
- **First tap wins.** Later taps get "Pehle hi jawab mil gaya."
- [Haan] refreshes the unit. [Bik gaya] marks it gone. [Rate badla] asks for the new demand and saves it.
- One answer reaches **every buyer waiting on that unit** (up to 20), in their chat.
- **At most 5 new asks per business per day.** After that the buyer only gets the "confirming" line; no ask is sent (it does not go to staff yet).
- **No tap in 20 minutes:** the buyer gets "Owner abhi masroof hain, woh khud yahin jawab denge." and the chat becomes the dealer's.
- Taps by a munshi count. Every tap is recorded by the phone's last 4 digits.

### 2.4 Undo

- **10-minute Undo** on: a [Haan] confirmation, a new rate after [Rate badla], [Bik gaya], a stock update [Theek hai], and [Sab theek] on the hot list.
- Undo restores the previous demand and status, and cancels buyer replies not yet sent. Reply: "Wapas kar diya." If some buyers were already told, it says so ("N buyers ko pehle hi bata diya tha, unhein khud bata dein").
- After 10 minutes, or a second time: "Undo ka waqt guzar gaya".

### 2.5 Hot list (on demand)

- Dealer types **`hot`**: up to **8 live units buyers asked about most in the last 3 days**, each with its demand, how many questions, and when last confirmed. Buttons [Sab theek] (confirms all shown, with Undo) and [Badlo] ("Jo badla hai woh likh dein, misal: '12 bik gaya, 15 ka 1.4 crore'").
- It arrives **when he types `hot` or `aaj`**. It does not arrive by itself in the morning yet.

### 2.6 Aaj ka din (on demand)

- Dealer types **`aaj`** (or `card`): the hot list, buyers who wrote overnight (22:00-09:30), buyers waiting on him over 2 hours, and units going stale.
- Not pushed automatically at 09:30 yet.

### 2.7 Ask about his business

- He asks RightHand's number in plain words ("DHA 6 mein kya hai?", "12 number ka kya scene hai?"). Answers come only from his listings, recent chats and facts, with phone numbers masked.
- **Not built:** "Ali ko kya bola tha?" with everything said to Ali, and "who confirmed each fact, when". Don't show that example.

### 2.8 Stock updates by text

- He types or forwards: "DHA 6 10 marla bik gaya", "#12 ka rate 1.45 crore", or `price 12 1.45 crore`.
- It reads back what it understood; nothing changes until he taps [Theek hai]. [Ghalat] drops it.
- Numbers are read by rules, not AI: "dedh crore", "150 lac", "1.5 cr" all mean the same. A figure it can't read changes nothing.
- **Typed or forwarded only.** Voice-note updates are not built.

### 2.9 Buyer matching ("buyers <code>")

- Buyers' messages are read for what they want (size, area, budget, rent or sale, listing number). Kept up to 60 days.
- When a confirmation **adds a unit, brings one back or lowers its price**, RightHand's number says: **"N buyers ne milta julta poocha tha — 'buyers <code>' likhein"**.
- **`buyers 12`**: up to 5 past buyers, each "Name (…4521): 'their line', 26 Nov" with a **ready message he taps and sends himself**. The only figure in it is a demand confirmed in the last 2 days.
- RightHand never messages those buyers. A buyer is suggested once per unit and at most once per 7 days. Staff phones see masked numbers and no links.
- A match needs 2 of: same size, a shared area word, demand within budget (+10%).

### 2.10 Handoff card

- On bargaining ("final", "kam karo", "discount", "token", "bayana"), a call request or missed call, asking for the owner or a person ("malik", "insaan se baat"), anger ("fraud", "dhoka"), or the 9th message in a day:
  - the buyer gets: "**{Owner} will reply here personally. {Owner} khud yahan jawab denge.**"
  - every registered phone gets a short card: "Ali (…4521): DHA 6, 1 kanal, ~1.6 cr cash, Sat visit." with **[Main sambhalta hoon]** / **[Bot continue]**.
- A voice note, photo or file with no text also goes to the dealer (the bot does not understand media).

### 2.11 Number safety and costs

- His number only **replies to people who messaged first**. No broadcasts, no cold messages, no templates from his number. Anything proactive comes from RightHand's own number, and only to him and his registered phones.
- About **950 bot replies a month per business**, inside Meta's free allowance. Over that, the bot goes quiet and he answers as normal. A cost guard, not a selling point.
- All Meta and AWS costs are Varcaz's. Never billed to the dealer.
- Off switch for the whole business. A chat can be handed back to the bot.
- No service can promise zero risk. We say "replies only", never "can't get banned".

### 2.12 Connecting (built: spec 0008)

- Done **on the dealer's phone**. A "Connect WhatsApp" message from RightHand arrives in his WhatsApp Business app; he taps it, logs in to Facebook, taps Continue and confirms in the app.
- **No QR code.** The link works once and expires in 15 minutes.
- Past chats are imported (with the connection) so RightHand learns his stock, tone and which contacts are already his.

---

## 3. Not built: never claim, or only as "Coming soon"

| Feature | Status | Safe wording today |
|---|---|---|
| **Voice notes** (dealer voice updates, buyer voice transcription) | Not built | "Voice notes: coming soon. Today, type or forward." Buyer voice notes go to the dealer. |
| **Automatic 09:30 morning push** (hot list, Aaj ka din) | Not built (needs a Meta template) | "Type `hot` or `aaj` any time. Automatic morning card: coming soon." |
| **F6 monthly value report / commission tracker** | Not built | "Monthly report: prepared by our staff during the pilot. Automatic report: coming soon." |
| Learned reply delay, "on site" mode | Not built | Fixed delay, 1-15 min |
| Price modes ([Rate batao] / [Range batao] / [Rate call pe]) | Not built | don't mention |
| Co-broked wording ("demand suni hai") | Not built | don't mention |
| Private quotes kept to one buyer | Not built | don't claim "a price you gave Ali never reaches others" |
| Plot number and block checks | Not built | amounts only |
| T+20 visit slot offer, 21:00 waiting-buyer list | Not built | don't mention |
| Commitment memory ("kal pics bhejta hoon" reminders), visit reminders | Not built | coming soon |
| "Ali ko kya bola tha?" full history | Not built | coming soon |
| Snooze, [Pata karta hoon], "sab ke liye / sirf is buyer" | Not built | coming soon |
| Munshi-specific routing and wording | Not built | Munshi taps count (built); routing: coming soon |
| 6th ask goes to staff | Not built | "At most 5 checks a day" |
| Co-broker fill, portal alerts | Not built | coming soon |
| 200-conversation eval set before go-live | Not built | don't mention |

**Never market at all (out of scope):** calls, negotiation, token money, groups, Status, posting to Zameen/OLX, market estimates, messaging owners or co-brokers, 360 tours, listing pages, a public demo bot, other industries as live.

**Check before using:** "Business facts (up to 40, learned from chats)". Spec 0009 changed this to scoped drafts until staff confirm. Leave it off the site. "Personal details stripped from stored chat text": keep off until the backend owner confirms the redaction scope (website spec blocker 6).

---

## 4. Pricing and what's included

| | Solo | Office |
|---|---|---|
| Price | **PKR 15,000 / month** | **PKR 25,000 / month** |
| For | A dealer who runs his own phone | An office where a munshi or family member also holds the phone |
| First month | **PKR 5,000** | **PKR 5,000** |

Included on both:
- All Meta (WhatsApp) and AWS costs. Never passed to the dealer.
- Every built feature in section 2.
- Setup with Varcaz staff, and staff checking replies (shifts 10:00-17:00 and 16:00-23:00, 7 days). Always say the hours; never imply staff watch at night.
- No lock-in. No share of commission. No credit card.

Office adds (honestly, today): more registered phones (munshi, staff) whose taps count, and staff call the munshi first to clear open checks. No extra built feature yet (website spec blocker 4).

Payment: spec says JazzCash/Easypaisa. Until Fahad confirms they're live, say "arranged at setup".

**The 3x promise**, one wording everywhere:
> "Every month we show you named buyers and rupees from your own chats. If it's under 3x your fee for 2 months, we call to fix it, or we stop billing."

During the pilot the report is prepared by staff (F6 isn't built). **Never** show the internal value model (38-90k, "2.5-6x") or any rupee estimate.

Fit: best for dealers with 60+ WhatsApp inquiries a month. Pilot: Lahore.

---

## 5. Onboarding steps

1. **Start on WhatsApp.** The dealer messages Varcaz's sales number (the site CTA, `ctaHref`; the number comes only from `VITE_SALES_WHATSAPP`).
2. **Connect on his phone.** The link arrives in his WhatsApp Business app: tap, Facebook login, confirm. No QR code, no credit card. On regular WhatsApp? He moves to the Business app on the same number.
3. **History import.** Past chats come in, so his old clients stay his and RightHand learns his stock and tone.
4. **Stock drafted.** From his chats (and Zameen/OLX listings at setup), marked own or co-broked; nothing is quotable until he confirms.
5. **Set up his phones.** Save RightHand's number. Register his munshi's and staff phones. Set the reply delay (default 6 min).
6. **Three habits.** Type or forward stock changes; tap the cards; type `aaj` or `hot`.
7. **First month PKR 5,000.** Staff check replies daily. A wrong reply pauses the bot until fixed.

Note for Fahad: spec 0009 plans an in-person setup visit of about 2.5 hours. The connection itself is on the phone. Confirm which one the site leads with.

What he needs: a phone with the WhatsApp Business app on his business number, a Facebook login (staff help create or recover one), his stock list or portal listings.

What stays the same: his number, his app, his chats and contacts. Old clients are never messaged. Before connecting, staff check broadcast lists and linked devices (Gate 0 has not yet confirmed what coexistence changes).

---

## 6. Objections and honest answers

| Objection | Honest answer |
|---|---|
| "Bot ghalat rate bata dega." | It can only send an amount you confirmed in the last 2 days. Anything else is blocked and it says it will confirm with you. Wrong tap? 10-minute Undo. |
| "Mere purane clients ko message karega?" | No. New contacts only. Anyone you've chatted with, saved contacts and staff phones stay yours for good. |
| "Number ban ho jayega?" | Your number only replies to people who messaged first. No broadcasts. We watch its health with Meta. No one can promise zero risk. |
| "Phone aur app chhorna parega?" | No. Same number, same app. You see every message. |
| "Buyer ko pata chal jayega bot hai." | Yes, if he asks, it says it is an automated assistant. It hands over the moment he wants a person. |
| "Main khud reply kar doon to?" | It sends nothing. The chat is yours. |
| "Main busy hoon, buttons kaun dabayega?" | Your munshi can. Max 5 checks a day. If nobody taps in 20 minutes, the buyer is told you'll reply yourself. |
| "Bargaining karega?" | Never. Bargaining, token, payment, NOC, transfer and legal questions come straight to you with a short card. |
| "Voice note samjhega?" | Not yet. Coming soon. Today voice notes come to you; stock updates are typed or forwarded. |
| "15,000 zyada hai." | First month 5,000. All WhatsApp and AI costs are ours. Every month you see named buyers from your own chats; under 3x for 2 months, we fix it or stop billing. No lock-in. |
| "Commission mein hissa?" | None. |
| "Card dena parega?" | No credit card. |
| "Facebook zaroori hai?" | Yes, once. WhatsApp's official connection needs it. We help. |
| "Band karna ho to?" | Off switch any time; disconnect any time; cancel with one WhatsApp message. |

---

## 7. Dealer pains in their own words

**Caution:** dealer interviews (`docs\research\dealer-interview-guide.md`) have not been run yet. These phrases come from spec 0009 and the interview guide. They describe the problem; **never present them as quotes from real dealers or as testimonials.**

| Pain | In his words | What RightHand does (built) |
|---|---|---|
| Silence: buyers write at night, on site, on Sundays, and go to the next of 3-6 dealers posting the same plot | "Aap ne der kar di." · "Raat ko message aaya, subah tak buyer gaya." | Replies when he hasn't (6 min by day, ~15 s at night) |
| Truth lives in his head, calls and dealer groups; much stock is co-broked | "Owner confirm karenge." · "Rate mere dimagh mein hai." | One-tap confirm asks; quotes only confirmed demand |
| Quoting a plot that already sold | "Woh to bik gaya tha." | [Bik gaya] closes it for every buyer; sold words in his updates hide the unit |
| Forgetting warm buyers | "Socha ke batata hoon" (buyer) · "Kal pics bhejta hoon" (dealer) | Built: `aaj` shows buyers waiting over 2 hours. Promise reminders: coming soon |
| Dead buyer list when a price drops | "Kis ne yeh plot maanga tha?" | `buyers <code>` with ready messages |
| Deal talk needs him | "Call karein." · "Final kitne ka?" | Handoff card, chat comes to him |

Vocabulary to use: marla, kanal, demand, token, bayana, file, DHA, Bahria, phase, block, plot, munshi, co-broked. Roman Urdu only inside chat and card mockups.

---

## 8. Banned in public copy (from website spec section 0)

- "never miss", "24/7", "zero risk", "AI closes deals", "final price", "QR" (except "no QR code"), "auto-deleted".
- Internal words: "coexistence", "second responder", "validator", "24-hour window", "templates", "HMAC", "LLM", "Bedrock", "control chat", "echo", "wa.me".
- "48h": say "in the last 2 days".
- No invented stats, testimonials, client logos, review stars, customer counts, rupee results.
- Every chat or card mock carries an "Illustrative" tag. Mock wording must match section 2 (for example the handoff line and the 20-minute holding line are exact).
- One primary CTA per view: **"Start on WhatsApp"** → `ctaHref` in `src/config/site.ts`. (Website spec 0001 used "WhatsApp us for a free demo"; Fahad's newer direction replaces it.)
