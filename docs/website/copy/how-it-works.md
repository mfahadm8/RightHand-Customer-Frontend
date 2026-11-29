# /how-it-works copy: reasoning

Source file: `src/content/site/v2/howItWorks.ts`. Process: `docs/website/copy-process.md`. Every claim is checked against `docs/website/product-facts.md` section 2. The page order is fixed by `src/pages/site/HowItWorks.tsx`.

## Stage 0 and 1: decisions and spine

- Audience, tone, single CTA ("Start on WhatsApp", context `howItWorks`) as locked in copy-process Stage 0.
- Core nouns used everywhere on the page: buyer, demand, confirm, stock, hand over, token.
- Headings read top to bottom: "Every buyer gets a reply. Every demand comes from you." / "What happens when a buyer writes at 11pm" / "Eight small jobs that keep a buyer waiting." / "One late reply can cost you the whole deal." / "You can't quote a demand you haven't confirmed." / "Your phone stays yours. Four rules make sure of it." / "Bring your WhatsApp. Keep your phone and your number."

## Stage 2: one job per section

| # | Section | Job | Visitor question | Message that must land | Action |
|---|---|---|---|---|---|
| 1 | Hero (dark) | State the mechanism as a dealer outcome | What does it actually do with my buyers? | Buyers get a reply; the demand always comes from you. | CTA |
| 2 | Steps | Walk one buyer through the loop | What happens, in order? | Six steps, and nothing is quoted until you confirm. | Scroll (no CTA: hero CTA is close above) |
| 3 | Handles (radial) | Show the scope | Which jobs leave my phone? | Eight small jobs, each real and built. | Scroll |
| 4 | Cost bars | Remind why speed matters | Why bother? | One late reply can cost the token. | Scroll |
| 5 | Why (CardCTA) | Answer "a price list bot does this" | Why not a cheaper bot with a rate list? | Only confirmed demand is quoted; the rest is asked. | CTA |
| 6 | Phone (SplitNote) | Answer fear of losing control | Will it embarrass me or take over my number? | Four safety rules. | Scroll (no button) |
| 7 | FAQ | (owned by content-faq-seo) | | | |
| 8 | Closing | Complete the hero tension | What happens if I message you? | Same number and phone; setup on your stock; PKR 5,000 first month. | CTA |

Three CTAs on the page, each in its own view, all identical in label and destination.

## Stage 3: section notes and fact checks

**Hero.** Pattern: contrast pair. "Every demand comes from you" carries the confirmed-demand rule (2.2). "when you haven't" covers the reply delay (2.1). No "24/7", no "AI" in the heading.

**Steps.** Ordered to match the home journey animation scenes (seek 4, 12, 20, 28, 44, 52) so the same frames can be reused. `defaultStep: 3` (the one-tap ask), following CI which opens step 3, and because the ask is the part no other bot does.
1. Night reply about 15 s, day delay 6 min default (2.1). "10 marla in DHA Phase 6" is a listing example, not a figure.
2. Own number, tone from his typed replies, buyer's language, one question at a time (2.1). Does not say "books visits".
3. Ask only when not confirmed in the last 2 days; three answers; first tap wins; munshi taps count (2.3). Button labels are given in English because Roman Urdu stays in mockups; the visual shows "Haan / Rate badla / Bik gaya".
4. Demand plus when confirmed; never "final"; unconfirmed amount cannot go out (2.2, the amount check is enforced in code).
5. Handoff triggers (token, discount, call request) and card fields name, area, size, budget, visit day, matching "Ali (…4521): DHA 6, 1 kanal, ~1.6 cr cash, Sat visit" (2.10).
6. "Each morning, type hot": the hot list is on demand (2.5); the automatic 09:30 push is not built, so the copy makes the dealer the one who asks. Matching on add, return or price drop, with a message he sends himself (2.9). RightHand never messages those buyers.

**Handles.** Eight labels, 3 to 6 words, each a built behaviour. Left out on purpose: voice notes (not built), visit booking (never), "remembers everything".

**Cost bars.** Problem framing; bar heights are illustrative and the chart label says "Illustration, not data". "Several dealers" instead of a count, since dealer interviews have not been run. No rupee or percentage figure.

**Why.** Pattern "plain truth about limits". "In the last 2 days" (never "48h"). Contrast with a stale price list, not with a named competitor.

**Phone / safety rules.** The four rules the task asked for, each from 2.1 and 2.2: steps back once he writes in the chat; never bargains or talks token; 8 replies a day then the buyer comes to him (the 9th message triggers the handoff); says it is automated when asked. No "can't get banned", no "nobody will know".

**Closing.** Answers the hero ("comes from you" / "keep your phone and your number"). Neutral on in-person visit vs phone-only connect (open decision 4): "We set RightHand up on your own number and stock". First month PKR 5,000, no credit card (section 4).

## Stage 8: audit notes

- No em dash, sentence case, no banned words (checked against product-facts section 8: no "24/7", "never miss", "final price", "48h", "coexistence", "LLM", "templates").
- Heading lengths 7 to 10 words; support paragraphs 20 to 34 words; step bodies 22 to 31 words (step 6 is at the top of the range).
- Not assessed: whether visitors open step 3 or click other steps (needs heatmap data).

## Open points for the integrator

- Story order: cost bars (problem) sit after the steps (mechanism), which copy-process Stage 2 warns against. The page order is frozen, so the copy frames it as "why speed matters". Consider moving `CostBarsSection` above `StepsSection`.
- `StepsSection` on this page gets no `stepVisuals`, so the detail panel shows the CI placeholder. Passing `[4, 12, 20, 28, 44, 52].map(t => <RightHandHeroAnimation seek={t} />)` would match the six steps.
- Closing `imageAlt` describes a dealer photo; the current image is a CI placeholder (open decision 1).
