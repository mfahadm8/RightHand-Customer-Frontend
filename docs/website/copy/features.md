# /features copy: reasoning

Source file: `src/content/site/v2/features.ts`. Process: `docs/website/copy-process.md` stages 0 to 3 and 8. Facts: `docs/website/product-facts.md` section 2 only. Anything from section 3 appears only as "Coming soon:".

## Stage 0. Locked decisions used

Audience, tension, core value, CTA and tone are taken as locked from copy-process.md stage 0. One primary CTA, "Start on WhatsApp", appears in the hero and the closing card only. These are separate views, never on screen together.

## Stage 1. Spine on this page

The home page tells the whole story. /features is the "what exactly does it do" page, so the headings carry four dealer outcomes in story order:

1. Hero: every buyer gets an answer, every demand gets your yes first.
2. Who for: dealers with more buyers than hours.
3. Rows: buyers get an answer, buyers hear only your demand, you take the deal talk, you know who to call.
4. Close: start for PKR 5,000.

Read top to bottom, the headings alone say what RightHand does and what the dealer keeps.

## Stage 2. Section jobs

| Section | Job | Dealer question | Message that must land | Failure mode avoided |
|---|---|---|---|---|
| Hero (PageHeroSection) | State the two promises | What does it actually do on my number? | It answers buyers when I can't, and never quotes without my yes. | A feature list in the H1; "AI" in the heading |
| Who for (WhoForSection) | Qualify | Is this for me? | Solo dealer, office with munshi, co-broked stock. Fit: 60+ inquiries a month. | Cards that look clickable or repeat the rows |
| Row: answer | Outcome 1, buyers get an answer | Will it reply over me, or to my old clients? | It waits my delay, steps back if I reply, never touches my contacts. | Claiming "24/7" or "instant" |
| Row: confirm | Outcome 2, only my demand | Will it quote a wrong or sold rate? | One-tap ask, first tap wins, demand with time, 20-minute fallback, Undo. | Implying plot numbers are checked |
| Row: handoff | Outcome 3, I take the deal | Will it bargain or lose my warm buyer? | Deal talk comes to me with a card; it never bargains. | Promising it books visits |
| Row: hotlist | Outcome 4, I know who to call | What do I get back? | `hot`, `aaj`, `buyers 12`. | Implying the morning push is built |
| Closing (CardCTA) | Convert | What does it cost to try? | First month PKR 5,000, connect on the phone, costs are ours. | A new promise at the end |

Grouping is by dealer outcome, not by system part. Stock updates by text sit under "only your demand" (they change what can be quoted). Number safety sits under "you take the deal talk" (what goes out from his number). Ask-about-business (2.7) is left off to keep each row at four paragraphs; it can go on /how-it-works.

## Stage 3. Line choices

- Hero H1 uses the contrast-pair pattern ("Every buyer gets an answer. Every demand gets your yes first.", 11 words). Nouns: buyer, demand.
- Hero lead names the three core verbs once (reply, check, hand over) in 29 words. Details line carries the status words: "Ready for the Lahore pilot" and the coming-soon note. Never "live".
- Row titles each carry a commercial noun (buyer, demand, chat, plots) and stay 8 to 11 words.
- Exact numbers come straight from section 2: 6 min default, 1 to 15; 23:00 to 09:30 and about 15 seconds; last 2 days; at most 5 asks a day; 20 minutes; 10-minute Undo; up to 8 units, last 3 days; over 2 hours; up to 5 buyers.
- Button names (Haan, Rate badla, Bik gaya, Theek hai, Main sambhalta hoon, Bot continue) are product labels, set in bold. Typed commands (`hot`, `aaj`, `buyers 12`, the stock update example) are set as code, since the dealer types them. No other Roman Urdu in page copy.
- "Demand" everywhere, never "price" for what buyers hear, and "never as a final price" stated once.
- Coming soon, from section 3: voice-note stock updates (row confirm) and the automatic morning hot list and day card (row hotlist).
- Closing uses "WhatsApp and server costs" rather than "Meta and AWS" (dealer language). Prices match section 4: PKR 5,000 first month, 15,000 solo, 25,000 office.

Left out on purpose: response-time results, customer counts, testimonials, the 3x promise (lives on home pricing), "Ali ko kya bola tha?", price modes, plot-number checks, visit reminders, 950 replies a month (a cost guard, not a selling point).

## Stage 8. Audit

- [x] No em dash. Sentence case. No "Because".
- [x] Banned words absent: never miss, 24/7, zero risk, final price (only "never as a final price"), QR (only "no QR code"), coexistence, templates, LLM, wa.me.
- [x] No phone numbers. No stats beyond product behaviour.
- [x] One primary CTA per view, label "Start on WhatsApp".
- [x] Row ids unchanged: answer, confirm, handoff, hotlist.
- [ ] Visual mocks in the four rows must match these facts (owned by the visual builders).
