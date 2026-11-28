# RightHand website copy and motion process

How the Calls Insight (CI) site copy and motion were made, written as a process a writer can repeat for RightHand pages.

Sources read (CI repo, read-only):

- `Calls-Insight-UX-Copy-Heatmap-Playbook.xlsx`, all 10 sheets: Start Here, Page Architecture, Heatmap Plan, UX Laws, Copy Rules, UI Rules, Conversion Events, Audit Scorecard, Decision Log, Sources & Glossary.
- `docs/storyboards/revenue-leaks/MOTION-SPEC.md` and the storyboard PNGs (hero, radial, bars, plus the `test-*-frame-01/02/03-final` and `restored-*` captures).
- Shipped copy in `src/home/components/*.tsx`, `src/home/components/hero-animation/*`, `src/home/HomeMotion.css`, `src/shared/useScrollReveal.ts`, and the Where Revenue Leaks page (`src/security/components/*.tsx`).

The CI playbook says of itself that it is "the operating system used to rewrite the website". It has 49 UX principles, 40 copy rules, 27 mapped sections and 36 heatmap hypotheses. This document turns that into steps. Where CI did something RightHand must not copy (a secondary hero CTA, fake numbers in the demo), the change is marked **RightHand change**.

---

## Stage 0. Lock the decisions before any copy is written

CI kept a Decision Log with each row marked Locked, Working rule or Test with data. Fill in the RightHand version first. Every later line of copy is checked against it.

| Decision | CI (locked) | RightHand (fill in, then lock) |
|---|---|---|
| Primary audience | Owners, operators, managers whose revenue depends on what happens after conversations | Property dealers (solo and office) in Lahore, Islamabad, Karachi who sell and rent plots, files and houses on WhatsApp |
| Core tension | "The business can see the number, but not the repeated conversation differences that shaped it." | Buyers message at all hours. The dealer can't answer every one with a confirmed demand, so warm buyers go cold or go to another dealer. |
| Core value (one sentence, no jargon) | "Trace results back through conversations, compare similar cases, coach one change, and check whether the number moves." | Answers buyers on your own WhatsApp number, checks stock with you in one tap, quotes only confirmed demand, and hands you the warm buyer. |
| Primary CTA | Book a Demo | **Start on WhatsApp** (to `ctaHref` in `src/config/site.ts`) |
| Secondary CTA | View Interactive Demo (visually secondary) | **RightHand change: none.** One primary CTA per view, no secondary button. |
| Tone | "Human, direct, simple, commercially grounded, and free of generic AI wording." | Same, in Pakistani dealer vocabulary: marla, kanal, demand, token, file, DHA, Bahria. |
| Punctuation | No em dash anywhere | Same |
| Case | Sentence case for titles and subtitles | Same |
| Claims | "A repeated pattern is a signal." Causal claims need comparable cases, an applied change, and a measured difference. | Claim only what the product does today. No stats, testimonials, client logos or response-time numbers that have not been measured. |
| Narrative order | Outcome, conversation difference, repeated pattern, manager action, proof, fit, method, next step | Lost buyer, why it happens, how RightHand handles a buyer, what the dealer still controls, proof of how it behaves, price, objections, next step |
| Visual language | Keep CI colors, Poppins, illustrations, portraits, SVG motifs, circles, restrained contour lines | Use the CI components and visual system (ported, not redrawn) |
| Layout rule | "Keep the existing broad layout unless a missing hierarchy or interaction requires change." | Keep the CI section layouts. Change words and images only. |

Checklist:

- [ ] Every row above has a RightHand answer and is marked Locked.
- [ ] The core tension fits in one sentence a dealer would say out loud.
- [ ] The core value fits in one sentence with no product jargon.

---

## Stage 1. Write the story spine (7 beats)

CI's "complete conversion story" had seven beats, each a single sentence:

| # | CI beat | CI line | RightHand line (draft) |
|---|---|---|---|
| 1 | Revenue tension | The number should be better. | Buyers asked. Not all of them got an answer. |
| 2 | Recognition | Different businesses share the same visibility problem. | Every dealer has the same 11pm "rate kya hai?" message. |
| 3 | Mechanism | Trace the result back through conversations. | RightHand answers on your number and checks stock with you first. |
| 4 | Repetition | Compare similar cases and find what keeps repeating. | It does the same thing for every buyer, every time: ask, confirm, quote. |
| 5 | Action | Coach the exact moment and one change. | You get the warm buyer with a short card and call them yourself. |
| 6 | Proof | Apply the change and check whether the number moves. | Every quote shows the demand and when you confirmed it. |
| 7 | Conversion | Bring the number that should be better. | Start on WhatsApp. |

Rule: if you read only the headings of the finished page from top to bottom, these seven beats must come through ("Make headings tell the story alone").

---

## Stage 2. Page architecture: one job per section

For every section, fill in the same columns CI used. Write nothing until the row is complete.

| Column | Question to answer |
|---|---|
| Order | Where does it sit in the story? |
| Section | Short internal name |
| Primary job | What must this section do? (one verb phrase) |
| User question | What is the visitor asking right now, in their words? |
| Message that must land | The one sentence they should remember |
| Primary action | Continue scrolling, or the CTA. Only one. |
| Evidence or visual role | What the picture proves or shows |
| Handoff to | Which section answers the next question |
| Expected attention | Very high, High, Medium, Low |
| Success signal | What event shows it worked |
| Failure mode | How this section usually goes wrong |
| Relevant principles | 2 to 4 laws from the UX Laws list |

CI's real rows (home page):

| # | Section | Job | User question | Message that must land | Failure mode |
|---|---|---|---|---|---|
| 1 | Hero | State the value in operator language | Why should I care in the first five seconds? | Your numbers show how many said yes. Calls Insight shows where the rest was lost. | Mechanism arrives before revenue value, or both CTAs look equal. |
| 2 | Industry recognition | Qualify without narrowing the product | Does this apply to my kind of business? | Different outcomes, same visibility problem. | Cards look clickable when they are only explanatory. |
| 3 | Pattern evidence | Explain why a sample is not enough | How is this different from listening to calls? | Connect conversations to outcomes, compare similar situations, find repeated differences. | Three concepts compete or the logic feels technical. |
| 4 | Actionable coaching | Turn insight into a manager action | What can a manager actually change? | Coach the exact moment, give one change, learn from stronger cases, remeasure. | Generic coaching language returns or cards become a feature grid. |
| 5 | Proof threshold | Earn confidence | Why should I trust the recommendation? | Show the conversation, show evidence strength, state when a pattern is not yet a cause. | Causal claims are overstated or proof arrives too late. |
| 6 | Outcome fit | Make the product adapt to the operation | Will this work with our definition of success? | Start with the business outcome, connect records, agree how changes are measured. | Too many examples make it feel industry-specific. |
| 7 | Six-step method | Reduce implementation uncertainty | What happens after we share the data? | Define, connect, compare, find, change, measure. | Default step confuses order. |
| 8 | FAQ | Resolve practical objections | What do you need, how much data, how do you know it worked? | Answer the questions that block a serious next step. | Questions become generic SEO content or repeat earlier sections. |
| 9 | Final CTA | Convert the informed reader | What should I bring to the conversation? | Bring the number that feels wrong and the conversations behind it. | The close introduces a new promise instead of completing the story. |

Checklist:

- [ ] Each section answers exactly one user question.
- [ ] No two sections land the same message ("Remove redundancy across sections").
- [ ] The order never jumps forward to the product and back to the problem.
- [ ] A problem page (CI: Where Revenue Leaks) deepens pain. It does not repeat the home page explanation.
- [ ] Each section has exactly one primary action. For most sections it is "Continue scrolling".

---

## Stage 3. Draft copy with the house rules

### 3.1 The anatomy CI uses in every section

1. **Eyebrow** (small, green or coral). Names the story phase. 3 to 7 words. Sentence case, no full stop.
   CI: "When conversations drive revenue", "From pattern to action", "Proof before confidence", "Before you bring us your calls", "The next step is simple".
2. **Heading (H1/H2).** One claim with a concrete noun. 5 to 13 words. Often two short sentences, or a contrast pair.
   CI: "Your numbers show how many said yes. Not where you lost the rest." (13), "Now the manager knows what to change." (7), "A recommendation has to earn your trust." (7).
3. **Support.** Explains the heading once. 1 to 2 short paragraphs, 15 to 35 words each, two to three sentences. Never restates the heading. Never starts with "Because".
   CI: "Managers can listen to a few calls. They cannot hear the pattern across the whole team, or see why similar situations keep ending differently." (25)
4. **Cards or items** (only when content is truly parallel). Title 3 to 7 words, body 12 to 25 words, one idea each. Three or four cards, max six steps.
   CI: "Compare like with like" / "A new lead is not compared with a returning customer. Similar need, source, value, and situation make the difference worth studying."
5. **One CTA** in the section, or none.

### 3.2 Headline patterns that CI actually shipped

| Pattern | CI example | RightHand shape |
|---|---|---|
| Visible result, missing reason | "Your numbers show how many said yes. Not where you lost the rest." | "Your phone shows who messaged. Not who you lost." |
| Small thing, big repeat | "One hidden problem can cost you revenue hundreds of times." / "One missed moment becomes a team-wide pattern." | "One late reply can cost you the buyer." |
| Scale contrast | "One conversation gives you an example. Hundreds reveal what keeps happening." | "One buyer you can handle. Forty at night you can't." |
| Many-but-same | "Different businesses. The same revenue problem." | "DHA, Bahria, Gulberg. The same 11pm message." |
| New state for the reader | "Now the manager knows what to change." | "Now you only call the buyers who are ready." |
| Earned trust | "A recommendation has to earn your trust." | "A quote has to match your demand." |
| Plain truth about limits | "You cannot coach what you cannot see." | "You can't quote what you haven't confirmed." |
| Close that answers the opening | "Bring the number that feels wrong." / "Your intuition is pointing at something. Now make it visible." | "Bring your WhatsApp. Keep your phone." |

### 3.3 Copy rules (from the Copy Rules sheet, by priority)

Critical:

- [ ] Lead with the money or the buyer, not the channel. CI: lead with revenue, not calls. RightHand: lead with the buyer or the deal, not "AI" or "automation".
- [ ] State the visible result before the invisible cause.
- [ ] Use operator language. If a dealer would not say it at the office, cut it.
- [ ] Keep the human intuition. The pain is knowing something is wrong without being able to prove it.
- [ ] One dominant idea per section.
- [ ] Headings tell the story alone.
- [ ] No redundancy across sections.
- [ ] No em dash. Use a full stop, comma, colon, or rewrite.

High:

- [ ] Sentence case everywhere.
- [ ] Headings are short and specific: every headline needs a commercial or operational noun (buyer, demand, plot, file, token, marla).
- [ ] Heading creates impact, support explains once.
- [ ] Support never starts with "Because".
- [ ] Short sentences for weight. A short line after a longer one. CI: "One gets the yes. The other leaves the person unsure."
- [ ] Contrast pairs, used sparingly. CI: "Similar situation. Different handling. Different result." Don't stack them.
- [ ] Name the exact failure type. CI: "A missed question. A weak answer. An unresolved concern." RightHand: "An old rate. A sold plot. A reply at 9am to a 11pm message."
- [ ] Cap examples at three.
- [ ] Problem, then mechanism, then action, then proof. Never back.
- [ ] Keep claims earned. Only claim what the product does.
- [ ] Explain the mechanism in human terms. CI: "Start with the result, then trace back through what people heard and did."
- [ ] Use the same core nouns everywhere. CI: result, conversation, pattern, change, measure. RightHand: buyer, demand, stock, confirm, hand over (pick once and keep them).
- [ ] No generic AI verbs: unlock, transform, elevate, revolutionize, empower, seamless, leverage.
- [ ] No empty superiority claims: better, smarter, powerful, advanced, best-in-class.
- [ ] CTA labels say what happens next. "Start on WhatsApp", never "Get Started", "Learn More".
- [ ] The CTA promise matches the destination. "Start on WhatsApp" must open a WhatsApp chat, not a form.
- [ ] Answer objections where they come up, not in the footer.

Medium and low:

- [ ] Verbs over abstract nouns: answer, confirm, quote, hand over, match. Not "enablement", "optimization".
- [ ] Each support paragraph has one job.
- [ ] No parenthetical drafting notes, no slash alternatives ("plot/file/house").
- [ ] Contractions only where natural.
- [ ] Line length about 45 to 75 characters on desktop. Break headings at meaning.
- [ ] Visual captions say what to notice. CI: "A transcript tells you what was said. The result tells you what it led to."
- [ ] Evidence before aspiration.
- [ ] Form labels are questions. Placeholders are examples, not labels. Errors say how to fix.
- [ ] The last CTA completes the opening tension. It doesn't open a new theme.
- [ ] Punctuation for pace, not drama. No "!!" or "...".
- [ ] Never fabricate percentages or results.

**RightHand additions:**

- [ ] Roman Urdu appears only inside chat mockups ("Still 1.5 cr? [Haan] [Rate badla] [Bik gaya]"). Page copy is English.
- [ ] Prices in PKR, written the way dealers write them: "PKR 15,000 a month". Demand in lakh and crore inside mockups ("1.5 cr", "85 lakh").
- [ ] No phone numbers in copy or source. The sales number only comes from `VITE_SALES_WHATSAPP`.
- [ ] Never say "AI agent", "chatbot" or "automation" in a heading. Say what it does.

---

## Stage 4. Visual rules for each section

From the UI Rules sheet. These decide where the copy sits and how much of it fits.

- [ ] One focal point per viewport: the eye lands on the main claim, then the CTA, then proof.
- [ ] Poppins only. Weights: 400 body, 500 or 600 labels, 700 headings.
- [ ] Desktop H1 52 to 64px, mobile H1 34 to 42px. If a mobile H1 needs five or six lines, cut words.
- [ ] Body 16 to 18px, line height about 1.5.
- [ ] Spacing on 8, 16, 24, 32, 48, 64, 96px steps.
- [ ] No horizontal overflow at 320, 390, 768, 1024, 1440px.
- [ ] One coral primary button per section, at least 44px tall. Everything else visually quieter.
- [ ] Static cards look static: no hover lift, shadow or arrow on things you can't click.
- [ ] Text contrast at least 4.5:1 (3:1 for large text). Visible keyboard focus.
- [ ] Coral is scarce: primary action, loss, the decisive cue. Green means fit, progress, confirmed.
- [ ] One dominant explanatory visual per section. It shows the exact relationship the heading claims.
- [ ] Reuse existing CI assets and SVG language first. Generate an image only when nothing fits.
- [ ] Desktop text and visual each about 45 to 55 percent when both matter (the wide two-column hero).
- [ ] Mobile stacks by meaning: message, support, CTA, then visual.
- [ ] Alternate light and dark sections only where the story changes phase (problem dark, explanation light, proof).
- [ ] Avoid card soup: cards only for content that is truly parallel.
- [ ] The first viewport explains itself: audience cue, value, short explanation, CTA, visual.
- [ ] The hero message is readable before any animation loads.
- [ ] Meaningful alt text. Empty alt for decoration.

**RightHand change on duplicate CTAs:** CI shows "Book a Demo" in the header and the hero at the same time. Fahad rejected duplicate buttons. In the first viewport, only one "Start on WhatsApp" button may be visible. If the header has a CTA, either hide the hero button or make the header CTA appear only after the hero scrolls out.

---

## Stage 5. Heatmap plan: write the expectations before launch

CI wrote expected heat as a hypothesis before any data existed. Do the same for every clickable element and for any visual that could look clickable.

Columns per row: Page, Section, Element, Device, Map type (Click, Dead click, Attention, Form), Expected heat 1 to 5, Confidence 1 to 5, User intent, Event name, Primary metric, If colder than expected, If hotter than expected, Required segments.

CI examples:

| Element | Map | Heat | Intent | If colder | If hotter |
|---|---|---|---|---|---|
| Hero Book a Demo (desktop) | Click | 5 | Act on the revenue problem | Value or CTA not compelling | Clicks without form starts: message mismatch on the destination |
| Hero visual | Dead click | 1 | Expect explanation, not interaction | n/a | Visual suggests controls or hidden detail |
| Industry cards | Dead click | 1 | Recognize fit, not navigate | Section may not help qualification | Cards look like links |
| Proof evidence cards | Attention | 5 | Decide whether to trust the claim | Proof appears too late | Proof is too weak or too technical |
| FAQ rows | Click | 3 | Resolve one objection | Low reach or weak scent | One dominant question should move earlier |
| Final Book a Demo | Click | 5 | Convert after the full story | Ending is weak or readers are tired | Long page is doing its job |

Interpretation rules (copy them verbatim into the RightHand plan):

- A heatmap shows where interaction gathered. It does not prove what people understood or why they acted.
- Combine click maps, scroll maps, attention, recordings and direct user evidence before changing the UI.
- Segment by page, device, source and intent first. Never act on one heatmap screenshot.
- Cursor movement is not eye tracking.

RightHand events to plan (adapted from CI's Conversion Events sheet): `page_view`, `nav_*_click`, `mobile_menu_open`, `hero_cta_click`, `final_cta_click`, `section_cta_click` (with `section_id`), `faq_expand` (with `question_id`), `section_view` (50 percent visible for 1s), `attention_time`, `dead_click`, `rage_click`, `scroll_depth` (25, 50, 75, 90). Each CTA event carries `device`, `source`, `scroll_depth`.

---

## Stage 6. Per-section templates

Each template: the slots, the limits, CI's real shipped example, and the RightHand questions to answer.

### 6.1 Hero

| Slot | Limit | CI example (home) |
|---|---|---|
| Eyebrow | 3 to 6 words, names the audience or trigger | When conversations drive revenue |
| H1 | 8 to 14 words, visible result then missing reason | Your numbers show how many said yes. Not where you lost the rest. |
| Support 1 | 20 to 30 words, what the product does in human terms | Calls Insight traces the result back through your team's conversations. It shows where revenue was lost and what your best people did differently. |
| Support 2 | 10 to 20 words, what the reader can now do | So managers can see what to coach, change it, and check whether the numbers move. |
| CTA | One primary | Book a Demo (CI also had a secondary "View Interactive Demo". **RightHand: drop it.**) |
| Visual | Right column, animated story of the full journey | 64s storyboard: call, analysis, moment, pattern, recurrence, diagnosis, coaching, monitoring |

CI problem-page hero: eyebrow "Where revenue leaks", H1 "One hidden problem can cost you revenue hundreds of times.", support "Managers can listen to a few calls. They cannot hear the pattern across the whole team, or see why similar situations keep ending differently."

Questions to answer for RightHand:

- What does the dealer already see? (messages on WhatsApp, a busy phone)
- What can't they see? (which buyers went unanswered, which quotes were old)
- What does RightHand do, in one sentence a dealer would repeat?
- What can the dealer do now that they couldn't before?
- Does the hero still make sense with the animation turned off?

### 6.2 Problem / leak

| Slot | Limit | CI example |
|---|---|---|
| Eyebrow | 3 to 6 words | The problem does not stay small |
| H2 | 6 to 12 words, small thing becomes big | What one person misses, the whole team can repeat. |
| Support | 30 to 45 words, name three exact failure types, then the consequence | A weak answer, a rushed explanation, or a missed question becomes expensive when it is repeated across shifts, locations, and new hires. The longer it stays invisible, the more normal it starts to look. |
| Symptom list (optional) | Up to 8 nodes of 2 to 4 words | Close rates vary. Good leads go cold. Customers call back. Training fades. Managers sample too few. |
| Visual caption | One sentence saying what to notice | The cost is not one bad conversation. It is the same unseen problem repeating. |
| Action | Continue scrolling | |

Second CI example: H2 "One missed moment becomes a team-wide pattern." Support: "A question goes unasked. A concern is left unresolved. The customer hesitates. The outcome is lost. When the same thing repeats across hundreds of conversations, the revenue loss grows before anyone can explain it."

Questions for RightHand: What are the three exact ways a dealer loses a buyer on WhatsApp? (late reply, old rate quoted, plot already sold) What does that look like at scale? (forty messages a night across DHA and Bahria listings) No invented loss figures.

### 6.3 How it works

CI split this into recognition, mechanism and action sections. Two real templates:

**Mechanism with three cards** (UnlockInsights):

| Slot | CI example |
|---|---|
| Eyebrow | From results to repeatable evidence |
| H2 | One conversation gives you an example. Hundreds reveal what keeps happening. |
| Support | Managers can listen to a few conversations and still miss the problem. Calls Insight connects conversations to outcomes, compares similar situations, and looks for differences that keep showing up. |
| Card 1 | Start with the outcome. A transcript tells you what was said. The result tells you what those words led to. Calls Insight brings the two together. |
| Card 2 | Find what keeps repeating. A missed question, weak answer, or unresolved concern may look small once. Repetition across the team makes it meaningful. (Chat mockup inside: "This concern appears often before a lost outcome." / "Show me the stronger conversations.") |
| Card 3 | Compare like with like. A new lead is not compared with a returning customer. Similar need, source, value, and situation make the difference worth studying. |

**Numbered steps** (Pricing.tsx, used as the method section):

| Slot | CI example |
|---|---|
| Eyebrow | From calls to measurable change |
| H2 | What happens after you share the data |
| Support | The work follows the same six steps. Each step must be clear before the next one can be trusted. |
| Steps (title 2 to 4 words, body 12 to 20 words) | 1 Define the result. 2 Connect conversations. 3 Compare similar cases. 4 Find the repeat. 5 Put one change to work. 6 Measure what followed. Example body: "The manager gets a specific change to coach, assign, or test with the right part of the team." |
| CTA | Book a Demo (one, inside the detail panel) |

Questions for RightHand: What are the steps in the order a buyer and dealer experience them? (buyer asks, RightHand asks dealer "Still 1.5 cr?", dealer taps Haan, buyer gets the confirmed demand, warm buyer handed over with a card, morning hot list, new stock matched to old buyers.) Which are cards (parallel) and which are steps (ordered)? Put each Roman Urdu line inside a chat mockup only.

### 6.4 Action / what the user controls (CI's "Now the manager knows")

| Slot | CI example |
|---|---|
| Eyebrow | From pattern to action |
| H2 | Now the manager knows what to change. |
| Support | Not "build more trust." Not "do better discovery." Calls Insight points to the part of the conversation that needs work and shows a stronger way to handle it. |
| 4 cards | Coach the moment, not the whole call. / Give each person one change they can practise in the next conversation, not a list of vague weaknesses. / Learn from the people already getting it right. / See whether the change worked. |

RightHand use: "Now you only call the buyers who are ready." Cards: the handover card, the one-tap stock check, the morning hot list, new stock matched to old buyers.

### 6.5 Proof

| Slot | Limit | CI example |
|---|---|---|
| Eyebrow | 2 to 4 words | Proof before confidence |
| H2 | 5 to 9 words | A recommendation has to earn your trust. |
| Proof card 1 | Title 5 to 8 words, body 20 to 35 words | See the conversation behind the finding. Hear the exact moment where the conversation broke. Read the transcript showing what the agent said versus what the script required. No interpretation. Just facts. |
| Proof card 2 | same | See how strong the evidence is. Track each agent's performance before coaching and after. |
| Guardrail strip (coral) | One or two sentences stating the limit | Calls Insight does not call every pattern a cause. Stronger claims require comparable conversations, a completed change, and a measurable difference afterwards. |

Proof rules:

- [ ] Proof shows how the product behaves. It is not a testimonial wall.
- [ ] Proof comes after mechanism and action, before fit, method and the final ask. This is the "credibility peak" (peak-end rule).
- [ ] State the limit honestly in the same section. CI's guardrail strip is the model.
- [ ] No invented stats, testimonials, logos or customer counts. **RightHand**: until real data exists, proof is the product's own receipts: "demand X, confirmed at T" on every quote, the dealer's own one-tap confirmation, the handover card. Guardrail example: "RightHand never quotes a demand you haven't confirmed. If you don't answer, it tells the buyer you'll confirm and come back."
- [ ] Numbers inside a mockup are clearly example data (CI's hero shows "64%", "42 calls matched", "1,284 completed calls" as illustration). For RightHand, keep mockup numbers to listing details (marla, demand, phase) and never present a performance metric.

### 6.6 Pricing

CI has no public price section: its "Pricing" component is the six-step method and its conversion is a demo booking. So the RightHand pricing section is built from CI's rules, not a CI layout:

| Slot | Limit | Draft from rules |
|---|---|---|
| Eyebrow | 2 to 4 words | What it costs |
| H2 | One concrete claim | One price. Meta and hosting costs are on us. |
| Plan cards (2, parallel) | Name, price, 3 lines max | Solo: PKR 15,000 a month. Office: PKR 25,000 a month. |
| First-month line | One sentence | First month PKR 5,000. No credit card. |
| CTA | One | Start on WhatsApp |

Rules applied: cards only because the two plans are truly parallel; no "most popular" badge (banner blindness, no evidence); no struck-through fake prices; anything that changes the price is stated here, not in the FAQ ("Do not hide primary value, pricing-relevant facts").

### 6.7 FAQ

| Slot | Limit | CI example |
|---|---|---|
| Eyebrow | 3 to 6 words | Before you bring us your calls |
| H2 | 5 to 8 words, in the reader's voice | What operators usually want to know |
| Support | One or two sentences framing why these questions matter | Calls Insight only works when conversations, outcomes, and team context can be connected. These are the practical questions to settle first. |
| Questions | 5, each a real objection, under 10 words | What do you need from us? / How many conversations do we need? / Will managers need to listen to more calls? / How do you know a recommendation worked? / Can Calls Insight work with our systems? |
| Answers | 2 to 3 sentences, 20 to 35 words, start with a direct answer | "No. Calls Insight narrows attention to the conversations and moments that deserve review. Managers spend their time deciding what to change and coaching it." |

Rules: questions cover what you need, how much, how much work it adds, how you know it worked, and does it fit my setup. Answers do not repeat earlier sections. Admit limits ("If the evidence is still early, the system should say so."). One question open by default. The whole row is a button with visible focus.

RightHand questions to cover: Do I keep my WhatsApp number and phone app? Will it ever quote a price I haven't confirmed? What happens when I don't reply to a stock check? What do I need to start? What do I pay and what is included?

### 6.8 Final CTA

| Slot | Limit | CI example (home) |
|---|---|---|
| Eyebrow | 3 to 5 words | The next step is simple |
| H2 | 5 to 8 words, answers the hero's tension | Bring the number that feels wrong. |
| Support | 25 to 40 words, what happens next and what you will be told | Show us the outcome you care about and a sample of the conversations behind it. We will tell you what can be measured, what cannot, and what a useful first analysis would require. |
| CTA | One | Book a Demo |
| Visual | Portrait with animated bars (PortraitBarsVisual) | |

CI problem-page close: "Your intuition is pointing at something. Now make it visible." / "Bring the result that feels wrong and the conversations behind it. Calls Insight can show whether a repeated difference is hiding inside them."

Rules: end on the opening tension (serial position, peak-end). No new promise. Say exactly what happens after the click.

---

## Stage 7. Motion storyboard method

CI used two kinds of motion: a long looping hero story, and short one-time reveals for sections.

### 7.1 Order of work

1. **Freeze the static design first.** CI's MOTION-SPEC: "The restored pre-animation implementation is the immutable visual baseline." Screenshot the final static state at desktop and mobile (`restored-*.png`).
2. **Storyboard 4 frames per visual** on one sheet: start, early, mid, final. The storyboard is a timing reference only, never production artwork. (CI's hero sheet: bubbles still, bubbles streaking out of the portal with blur, decelerating, landed. Radial: center dim with 4 stubs, center glowing with 8 connectors, cards around, final. Bars: empty panel, 2 bars, all 6 growing, final heights.)
3. **Write the motion spec in plain bullets**: what is preserved, trigger, order, duration, easing, what must not be added, how it ends.
4. **Build it**, ending exactly on the baseline geometry.
5. **Validate with captured frames**: initial, mid, final at desktop and mobile (`test-*-frame-01`, `-02`, `-03-final`, `test-mobile-hero-mid`, `-final`). Compare the final frame to the baseline. "Any final-state geometry drift is a release blocker."

### 7.2 Section reveal rules (one-time)

- Trigger: when the visual itself enters the viewport. CI's `useScrollReveal` uses IntersectionObserver with `threshold: 0.18`, `rootMargin: 0px 0px -12% 0px`, adds `.is-visible` once, then stops observing.
- Duration: single elements 0.5 to 0.9s. A whole sequence under about 1.3s (radial). Hero bubble arrival 650 to 900ms.
- Stagger: 0.06 to 0.12s between siblings (heading items at 0, .1s, .2s). Bars: 105ms left to right.
- Easing: CI's main curve is `cubic-bezier(.22, 1, .36, 1)` (fast start, soft landing; used 35 times). For pops with a small overshoot: `cubic-bezier(.16,.9,.22,1.12)`. Opacity uses plain `ease` and runs slightly shorter than the transform (e.g. opacity .52s, transform .68s).
- Order: wake the center or cause first, draw connectors outward, then reveal results (clockwise for radial, left to right for bars).
- Preserve geometry: grow from the existing baseline, don't move things sideways, don't add rings, axes, labels or decoration that the static design lacks.
- Motion explains a relationship (cause to effect, repetition, state change). It is never ornament.
- Run once and stop. Infinite motion only for small state signals (a play ring, a radar sweep) and never next to the main copy or a form.

### 7.3 Hero story animation (looping)

CI's hero tells the full product journey as one 64-second master loop of scenes. Every element's keyframes are percentages of the same 64s timeline, so scenes never drift out of sync.

| Scene | Time (of 64s) | What it shows |
|---|---|---|
| Origin: the call | 0 to 14s | Agent portrait in a capsule. Caller bubble arrives (about 0.8s in), types "Before I book, what would this cost?". Agent reply bubble types "It starts at $X..." |
| Post-call analysis | 9 to 14s | Card "Completed call / Post-call analysis" with radar and "Analyzing completed call..." |
| Critical moment | 14 to 22s | Replay the agent line, "PRICE came before VALUE", finding "Price before value" |
| Pattern | 22 to 31s | Three metrics and "Pattern confirmed" |
| Recurrence | 31 to 39s | Same question from three agents, "+2 more agents", "Same moment · different agents · consistent pattern" |
| Diagnosis | 39 to 47s | Three numbered coaching targets |
| Proof / action | 47 to 56s | Replay weak clip, compare best clip, assign the fix, "Remeasure the next 50 eligible calls" |
| Monitor | 56 to 63.5s | "Watching the next 50 calls", three steps, progress |

Rules taken from the build:

- One scene visible at a time. Scenes are gated with `visibility` and `opacity` steps on the shared timeline, roughly 8s each.
- Each arrival completes in about half a second. Text inside a card types after its container lands (typewriter at about 34ms per character, `steps()` timing, clip-path reveal).
- Bubbles arrive with a short blur (3px to 0) and the overshoot curve. "Punch comes from speed and fill, never from shadow": no box shadows inside the stage.
- Color carries meaning: coral for the problem moment, green for the fix and confirmation.
- The scene copy reads as a story with a heading per scene (small kicker plus 2 to 5 word title).
- The visual is `role="img"` with an `aria-label` that tells the whole story in one sentence, plus a hidden `figcaption`. Scene markup is `aria-hidden`.
- A debug query param (`?ciHeroTime=NN`) pauses the loop at any second for screenshots and review.
- Reduced motion: all animation off, show the final, resolved scene (monitor) as a static image.

RightHand hero storyboard to draft with the same method (8 scenes, about 8s each): buyer message arrives at night in Roman Urdu; RightHand replies on the dealer's number; stock check to the dealer "Still 1.5 cr? [Haan] [Rate badla] [Bik gaya]"; dealer taps Haan; buyer gets "demand 1.5 cr, confirmed at 9:42"; buyer turns warm; handover card to dealer; morning hot list and new stock matched. Final static scene for reduced motion: the handover card.

### 7.4 Reduced motion checklist

- [ ] `@media (prefers-reduced-motion: reduce)` turns off every animation and transition in the section.
- [ ] Hidden start states (opacity 0, clip-path, transforms, dash offsets) are reset so the final state shows.
- [ ] The reveal hook adds `.is-visible` to everything immediately when reduced motion is on or IntersectionObserver is missing.
- [ ] The looping hero shows one meaningful final frame.
- [ ] Nothing on the page needs motion to be understood.

---

## Stage 8. Audit before calling it done

Score each question Pass (1), Partial (0.5) or Fail (0), weighted 3 to 5, with evidence. Opinion is not evidence. CI's questions, adapted:

- [ ] (5) Can a first-time dealer explain what RightHand does after five seconds?
- [ ] (5) Does the page tie RightHand to buyers and deals before explaining how it works?
- [ ] (5) Would a dealer naturally say these words?
- [ ] (4) No em dash anywhere in visible copy.
- [ ] (5) Does "Start on WhatsApp" mean the same thing everywhere and open WhatsApp?
- [ ] (5) One focal message and one primary action per viewport (no duplicate buttons on screen).
- [ ] (4) Static visuals don't look clickable.
- [ ] (5) Contrast and focus pass.
- [ ] (5) No horizontal scroll at 320 and 390px.
- [ ] (5) Section order follows the story spine.
- [ ] (5) Proof appears before pricing and the final ask.
- [ ] (5) No invented stats, testimonials, logos or claims the product doesn't support.
- [ ] (3) FAQ covers real dealer objections and doesn't repeat sections.
- [ ] (5) Final motion frames match the static baseline at desktop and mobile.
- [ ] (5) Reduced motion shows complete, readable content.
- [ ] No phone numbers, secrets or tokens in the repo.

Mark anything that needs real behavior data as "Not assessed" with the data needed. Don't mark it Pass.

---

## Stage 9. Keep the decision log

Record every lasting decision as Locked, Working rule, or Test with data, with the reason and where it applies. CI's "Test with data" rows are the template for RightHand's first questions after launch: is proof reached by enough mobile visitors, do static cards get dead clicks, which FAQ question dominates (promote it earlier), and does the single CTA convert from every section.
