# Home page copy: process record

Source of the copy: `src/content/site/v2/home.ts` (`homeContent`, plus the proposed `homeFaqCopy`).
Process: `docs/website/copy-process.md`, stage by stage. Truth sheet: `docs/website/product-facts.md` (section numbers below refer to it).

## Stage 0. Decisions used (all Locked in copy-process.md)

- Audience: property dealers, solo and office, selling and renting plots, files and houses on WhatsApp.
- Core tension: buyers write at all hours; without a fast reply that carries a confirmed demand, the buyer goes to the next dealer.
- Core value: answers buyers on your own number, checks stock with you in one tap, quotes only confirmed demand, hands you the warm buyer.
- One primary CTA, "Start on WhatsApp", context `home`. No secondary button anywhere on the page.
- Tone: plain, dealer vocabulary (demand, marla, munshi, token, plot, DHA). No em dash. Sentence case. Roman Urdu only inside the chat mockup.
- Claims: section 2 only. Coming-soon items (voice notes, morning push) appear only as "not yet" in the FAQ.

## Stage 1. Story spine as shipped (headings only, top to bottom)

| Beat | Heading on the page |
|---|---|
| 1 Tension and outcome | The 11pm buyer gets a reply. The demand is one you confirmed. |
| 2 Recognition | One late reply can cost you the buyer. |
| 3 Mechanism | It replies on your number. You decide every price. |
| 4 Repetition (method) | What happens when a buyer messages you |
| 5 Action | Now you only call the buyers who are ready. |
| 6 Proof | A quote has to match your demand. |
| Fit / price | One monthly price. Every WhatsApp cost is ours. |
| Setup | Connected from your phone. No QR code, no new number. |
| FAQ | What dealers ask before they start |
| 7 Close | Keep your number. Let it answer the 11pm buyer. |

The close repeats the hero's "11pm buyer", so the page ends on its opening tension (serial position, peak-end).

## Stage 2. Architecture (one job per section)

| # | Section (`homeContent` key) | Job | User question | Message that must land | Action | Visual role | Failure mode guarded |
|---|---|---|---|---|---|---|---|
| 1 | hero | State the outcome in dealer language | Why care in five seconds? | Night buyers get a reply, and only with a demand I confirmed | CTA | Journey animation: night message to handoff card | Mechanism before outcome; two buttons |
| 2 | leaks | Name the exact ways a buyer is lost | Is this my problem? | A late reply, an old rate or a sold plot loses the buyer | Scroll | Radial: 8 loss moments | Invented loss figures |
| 3 | whatItDoes | Explain the mechanism in human terms | What does it actually do? | Replies on my number, asks me before quoting, steps back when I write | Scroll | Night reply, one-tap chat, matched buyers | "AI" jargon, three ideas competing |
| 4 | steps | Remove order uncertainty | What happens to one buyer, step by step? | Six steps, same every time; I confirm, it waits and asks | Scroll (no button, `cta` omitted) | Paused frame of the hero journey per step | Default step confuses order (opens on step 3, the confirm tap) |
| 5 | afterReply | Show what the dealer controls now | What do I get on my side? | Short cards and lists; I only call ready buyers | Scroll | Handoff card, one-tap, hot list bars | Becoming a feature grid |
| 6 | proof | Earn trust | Will it say a wrong price? | Every amount must match a demand I confirmed, or no figure goes out | Scroll | Proof art plus the limit band | Overclaiming (time stamp is prompted, not enforced, so the cards claim the amount rule, not the time) |
| 7 | pricing | State the price and what changes it | What does it cost, what's included? | 15k solo, 25k office, first month 5k, no card, WhatsApp costs ours, 3x promise | CTA (band) | Pricing value visual in the band | Hidden conditions; "most popular" badge |
| 8 | setup | Reduce setup worry | How hard is it to connect? | On my phone, no QR, same number, old clients stay mine | Scroll (`cta` omitted: the pricing band CTA sits just above, one CTA per view) | Portrait placeholder | Picking the onboarding lead message (left open, see below) |
| 9 | FAQ | Resolve the objections that block the click | Will it…? | Ten direct answers | Expand rows | none | Repeating sections or pricing |
| 10 | finalCta | Convert | What happens after I tap? | Send a WhatsApp, short call, connect on your phone | CTA | Portrait bars | New promise at the end |

## Stage 3. Section by section

### Hero
- Eyebrow "For property dealers on WhatsApp" (5 words): audience cue.
- H1 (12 words) uses CI's two-sentence contrast. The task asked for the outcome the dealer feels: the night buyer is answered (built: about 15 s at night, section 2.1) and the price is not stale (built: only demand confirmed in the last 2 days, section 2.2). I rejected "No buyer left waiting" and "never miss" because they are absolute and banned or close to banned (per-buyer cap of 8, monthly cost guard, 5 asks a day).
- Support 1 (24 words): what it does, in the dealer's words. Support 2 (17 words): what he can do now. "Every rate they heard is one you stand behind" stays true because amounts are enforced.
- Works with animation off: the copy alone states audience, outcome and CTA.

### Leaks (radial)
- H2 is CI's "small thing, big repeat" pattern, using the playbook's own RightHand shape: "One late reply can cost you the buyer."
- Support names exactly three failure types (late reply, old rate, sold plot), then the consequence. "Often gets the visit" rather than "usually wins": no measured data.
- 8 labels, 2 to 4 words. Dropped the placeholder's "Voice note left waiting": RightHand does not handle voice notes, so listing it as a solved leak would imply a feature that is not built.

### What it does
- H2 contrast pair (9 words) carries the trust idea early: it speaks, you decide prices.
- Card bodies quote the exact built numbers: 6-minute default delay, about 15 seconds at night, 2 days.
- Chat mockup line matches section 2.3 wording: "Buyer waiting: #12 <unit> still PKR 1.5 crore?" with the unit filled with listing details (DHA Phase 6, 10 marla), dealer bubble "Haan".

### Steps
- CI method pattern: eyebrow "From first message to your call", H2 "What happens when a buyer messages you", six ordered steps, step 3 open by default (the one-tap confirm, the most distinctive step).
- Step bodies 17 to 24 words. Button labels (Haan, Rate badla) kept out of section copy per the Roman Urdu rule; they live in the visuals.
- Six steps line up with the six `seek` frames [4, 12, 20, 28, 44, 52] of the hero journey.

### After the reply (bento)
- H2 is the playbook's "new state for the reader" shape: "Now you only call the buyers who are ready."
- coach to handoff card (section 2.10 fields), practice to one tap plus 10-minute Undo (2.3, 2.4), benchmark to `hot` (2.5: up to 8 units, 3 days), measure to buyer matching (2.9: he sends the ready message himself; RightHand never messages those buyers).
- Hot list is "when you ask" (typed `hot`), never "every morning": the morning push is not built.

### Proof
- H2 is the playbook's "earned trust" shape. Card 1 claims only the enforced rule (amount equals a confirmed demand, given as demand, "token se pehle tak" rendered as "valid until token", never final). Card 2 is the honest fallback and the 20-minute handover (2.3).
- Band states the guardrail the way CI's coral strip does: what happens when the rule would be broken (2.2: rewrite, then holding line and alert).
- No testimonials, no counts.

### Pricing
- CI has no public pricing; built from the rules in copy-process 6.6. H2 one concrete claim. Two parallel plan cards, three bullets each, no badge, no struck prices.
- Office bullets claim only what Office adds today (more registered phones whose taps count, staff call the munshi first). Staff hours stated (10:00 to 23:00, from the two shifts).
- Band: first month line plus the 3x promise in its one approved wording, verbatim. "Every WhatsApp cost is ours" is the dealer-facing form of "all Meta and AWS costs"; payment method is left out ("arranged at setup" belongs in onboarding).

### Setup
- Neutral between the open onboarding decision (in-person visit vs phone-only connect): it states what is built (connect from the phone, no QR code, history import, register the munshi) and "short call" consistent with the foundation footer copy.
- Image alts describe the placeholder photos honestly (they are not dealers).

### FAQ (`homeFaqCopy`, proposed)
- Ten objections from section 6, each question under 10 words in the dealer's voice, answers 22 to 31 words, direct answer first.
- Limits admitted: voice notes "not yet", ban risk "nobody can honestly promise no risk" (avoids the banned phrase "zero risk").
- Price objection deliberately not repeated: the pricing band already carries first month and the 3x promise (no redundancy rule).

### Final CTA
- Eyebrow "One WhatsApp to start". H2 answers the hero ("11pm buyer"). Support says exactly what happens after the click (WhatsApp, short call, connect on phone) and restates the trust line (5,000, no card, costs ours).

## Stage 4. Visual notes for the integrator
- One coral CTA per view: hero, pricing band, final. Steps and setup have no button.
- H1 is 12 words, fits about 3 lines at 64px desktop and 4 to 5 lines at 34px mobile.

## Stage 5. Heatmap hypotheses (home)

| Element | Map | Expected heat | If colder | If hotter |
|---|---|---|---|---|
| Hero Start on WhatsApp | Click | 5 | Outcome not compelling, or header CTA appears too early | Clicks without a sent WhatsApp: prefill or destination mismatch |
| Hero journey animation | Dead click | 1 | n/a | Scenes look like controls |
| Leak radial labels | Dead click | 1 | n/a | Labels look like links |
| Steps list | Click | 3 | Readers skip the method | Good: method answers order worry |
| Proof cards | Attention | 5 | Proof sits too low on mobile | Trust is the main objection, move earlier |
| Pricing band CTA | Click | 4 | Price is the blocker, check FAQ expands | Price is clear and acceptable |
| FAQ rows | Click | 3 | Low reach | One question dominates, promote it into a section |
| Final Start on WhatsApp | Click | 5 | Ending weak or readers tired | Long page doing its job |

## Stage 8. Audit (copy-level only)

| Question | Score | Evidence |
|---|---|---|
| Five-second test | Pass | H1 plus support 1 say who, what and outcome |
| Buyers and deals before mechanism | Pass | Hero and leaks precede whatItDoes |
| Dealer words | Pass | demand, plot, munshi, token, marla, DHA |
| No em dash | Pass | grep on home.ts finds none |
| One CTA meaning | Pass | Every CTA is "Start on WhatsApp", context home |
| One CTA per view | Partial | Copy omits steps and setup buttons; header behaviour is the shell's job |
| Story order | Pass | Spine table above |
| Proof before pricing and final ask | Pass | proof sits before pricing |
| No invented stats or claims | Pass | Every number is a section 2 or 4 fact |
| FAQ covers real objections, no repeats | Pass | Section 6 list, price objection left to the band |
| Behaviour data | Not assessed | Needs launch heatmaps and events |

## Stage 9. Decision log entries from this pass

- Working rule: hero outcome phrased as "The 11pm buyer gets a reply" instead of absolute promises (no "never miss", no "every buyer").
- Working rule: proof claims the enforced amount rule, not the confirmation time stamp (prompted, not enforced).
- Open for Fahad: onboarding lead message (setup copy is neutral until he decides).
- Open for Fahad: a 10-item home FAQ (task asked for 8 to 10) versus the five-item CI pattern in `types.ts`.
- Test with data: whether "Five dealers, same plot" reads as a claim; replace with "Buyer asks other dealers" if feedback says so.
