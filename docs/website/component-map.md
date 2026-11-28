# Calls Insight to RightHand: component map

Source (read only, never modify): `H:\Products\CallsInsights-Frontend-Public` (React 19, Vite 7, Tailwind 4, live at callsinsight.com).
Target: this repo, branch `feat/website` (React 19, Vite 5, Tailwind 3, react-router 7, SSR prerender via `scripts/prerender.mjs`).

Rule from Fahad: replicate Calls Insight's components and visuals. Do not invent new component designs. Port the markup, CSS, and motion. Replace only the copy, the data, and the CI-branded artwork. One primary CTA per view: "Start on WhatsApp" → `ctaHref(context)` from `src/config/site.ts`.

All CI paths below are relative to `H:\Products\CallsInsights-Frontend-Public\src`.

---

## 1. Source inventory at a glance

| Area | Files | Lines |
|---|---|---|
| Home page | `home/index.tsx`, `home/components/*.tsx` (9), `home/HomePage.css` (2219), `home/HomeMotion.css` (1496) | ~4.3k |
| Hero journey animation | `home/components/hero-animation/CallsInsightHeroAnimation.tsx` (186), `.css` (1814), `CallsInsightHeroTypewriter.css` (62) | ~2.1k |
| Revenue Leaks page (the "security" folder) | `security/index.tsx`, `security/components/*.tsx` (7), `security/Security.css` (2492) | ~3k |
| About | `about/About.tsx`, `about/CTAAbout.tsx`, `about/index.tsx`, `about/AboutSection.css` (115) | ~240 |
| Contact / Demo | `Contact/*`, `demo/*`, `styles/forms.css`, `services/api.ts` | not ported (forms and API, RightHand has no form) |
| Shared | `shared/Header.tsx` + `Header.css`, `shared/Footer.tsx`, `shared/Hero.tsx`, `shared/CardCTA.tsx`, `shared/useScrollReveal.ts` | ~560 |
| Global | `index.css` (78), `App.css` (Vite boilerplate, **not imported anywhere**, ignore), `main.tsx`, `App.tsx` | |

Config facts:
- `tailwind.config.ts` defines colors (primary `#dc425f`...) and fonts, but **Tailwind 4 ignores it** (no `@config` line in `index.css`). CI TSX uses arbitrary hex classes (`bg-[#353848]`, `text-[#82C441]`), never `bg-primary`. The config is useful only as a token list (section 3).
- `index.html` has no font links. Fonts load from `index.css`: Google Fonts `@import` of Poppins 400/500/600/700 and Montserrat 600, plus a local `@font-face` "Univers" bold (`assets/fonts/UniversBold.ttf`) used for the header/footer wordmark.
- `package.json`: the public pages use only `react`, `react-dom`, `react-router-dom`, `recharts` (Threatscape chart). `chart.js`, `react-chartjs-2`, `cytoscape` are not imported anywhere in `src`. No framer-motion: **all CI motion is pure CSS** (keyframes plus an IntersectionObserver that adds a class).

---

## 2. Component catalogue

Format for each: path · renders · props · CSS (file → classes) · assets · animation · porting notes · **becomes in RightHand**.

### 2.1 Shared building blocks

#### `shared/useScrollReveal.ts`
- Hook `useScrollReveal(rootSelector)`. Finds every `[data-reveal]` under the root and adds `is-visible` once it enters view (IntersectionObserver, `rootMargin: 0 0 -12% 0`, `threshold: .18`, unobserve after the first hit). With reduced motion or no IO support, it adds `is-visible` right away.
- Every `*-motion` rule in `HomeMotion.css` is keyed on `.is-visible`.
- Port: **copy verbatim** to `src/components/site/useScrollReveal.ts`. SSR safe (runs only in `useEffect`).
- No-JS / prerender caveat: elements under `[data-reveal]` start at `opacity: 0`, so the prerendered HTML is invisible until hydration. The text is still in the DOM for crawlers. To keep it visible when JS fails, gate the hidden start state behind a class that JS adds (for example `html.rh-js .transform-motion [data-reveal] { opacity:0 }`, with `document.documentElement.classList.add('rh-js')` in `main.tsx`). This is the only selector change allowed in the motion CSS.
- **Becomes:** the reveal engine for all RightHand pages (`SiteLayout` calls `useScrollReveal(".rh-site")`).

#### `shared/Header.tsx` + `shared/Header.css`
- Renders a sticky white header: logo SVG plus the "Calls Insight" wordmark (Univers 1.8rem), centred nav (`.main-nav`, the active link has a 4px `#dc425f` bottom border), a "Log In" link, a `.cta-button` "Book a Demo", and a hamburger with an inline SVG that toggles `.mobile-menu`.
- Props: none (`navLinks` array inside).
- CSS: `Header.css` → `.site-header` (sticky, z 1000, border-bottom `rgba(35,35,35,.14)`), `.header-container` (1440 max, 80px tall, 0 80px padding), `.logo-wrapper`, `.brand-text`, `.main-nav`, `.header-actions`, `.login-btn`, `.cta-button` (8px radius, 600 weight, 12px 24px padding), `.mobile-menu-toggle`, `.mobile-menu`, `.desktop-only`, plus media queries.
- Assets: `assets/Logo light.svg` (CI brand mark: **do not copy**, use RightHand `public/favicon.svg` / `src/assets/brand`).
- Animation: none. Uses `useLocation`.
- **Becomes:** `SiteNav.tsx` (replaces the home-made v1 nav). Links: Home, How it works, Features, Onboarding. Drop "Log In". Header CTA: to keep one primary CTA per view, the header CTA must not sit beside the hero CTA. Either (a) the header carries no CTA, or (b) it shows `.cta-button` "Start on WhatsApp" only after the hero CTA scrolls out of view (IntersectionObserver on the hero button). Recommend (b). Apply the same rule to the existing `MobileCtaBar`.
- Variant `security/components/Header.tsx` uses the dark header (`.sec-site-header`, `.sec-main-nav`, `.sec-mobile-nav-toggle` with 3 spans, `.sec-mobile-menu*`, from `Security.css` lines 1–77 and 2341–2400). It uses `Logo dark.svg`. **Becomes:** the nav variant on dark-hero pages (/how-it-works) via a `tone="dark"` prop on SiteNav.

#### `shared/Footer.tsx`
- Renders the dark footer (`#353848`, 80px padding): logo + wordmark + "© 2026", a "Company Info" link column, and a "Get Started" column with a paragraph and a `.cta-button`.
- CSS: `HomePage.css` 1062–1166 → `.site-footer`, `.footer-content`, `.footer-column-main`, `.footer-logo-wrapper`, `.footer-brand-text`, `.copyright`, `.footer-links`, `.footer-column`, `.footer-column .cta-button`. Mobile rules in the 768 media block.
- **Becomes:** `SiteFooter.tsx`. Columns: RightHand (How it works, Features, Onboarding), Legal (Privacy, Terms, Data deletion), contact email from `CONTACT_EMAIL`, legal line from `LEGAL_ENTITY`, address only if `BUSINESS_ADDRESS` is set. Footer CTA is optional: the footer is its own view, so one `.cta-button` is allowed.

#### `shared/Hero.tsx` (used by `Contact/Hero.tsx`)
- Renders a two-column grid hero: left has a green subtitle, h1 `text-4xl md:text-5xl font-bold`, a description (semibold lead plus optional details), a primary `.cta-button-large`, and an optional video link. Right has an image inside a panel tinted `imgBgColor || #F6F6F6`.
- Props: `subtitle?, title, description, details?, primaryButtonText?, primaryButtonLink?, secondaryButtonText?, secondaryButtonLink?, showVideoLink?, imageSrc, playIcon?, imgBgColor?`.
- CSS: `HomePage.css` 4–98 → `.hero-section`, `.hero-container`, `.hero-content`, `.hero-description`, `.hero-buttons`, `.cta-button-large`, `.video-link`, `.play-icon-wrapper`, `.hero-image-area`, plus Tailwind utilities. Uses `container` (CI global `.container` = 1440 max).
- **Becomes:** the `/onboarding` and `/features` page hero (light). Drop the secondary/video props (one CTA). Visual: a static, paused frame of the RightHand journey animation (see 2.2, seek support) or a RightHand image.

#### `shared/CardCTA.tsx` (exported as `CTASecure`; used by `security/components/CTASecure.tsx` and `about/CTAAbout.tsx`)
- Renders a two-column section: subtitle, h2, description, and a `.cta-button-large` Link on the left; an image inside `.sec-locker-shield-container` on the right.
- Props: `subtitle, title, description, imageSrc, imageAlt, buttonText = "Book a Demo", buttonLink = "/demo"`.
- CSS: `Security.css` 1502–1605 → `.sec-cta-secure-section` (140px 80px), `.sec-cta-secure-container`, `-content`, `-subtitle`, `-title`, `-description`, `-image`, `.sec-locker-shield-container`; `.cta-button-large` from `HomePage.css`.
- Assets: `assets/images/image (5).png` (972 KB photo).
- **Becomes:** the closing "explain + act" block on `/how-it-works` and `/features`. Change `buttonLink` to an external `href` from `ctaHref()` (render `<a>` instead of `<Link>`, with `target="_blank" rel="noopener"`).

### 2.2 Home page (`home/index.tsx`)

Order: Header → Hero → PeaceOfMind → UnlockInsights → TransformOrganization → ShowMeProof → CtaTrial → Pricing (actually a steps section) → FAQ → Partner → Footer. Root `div.home-page`, `useScrollReveal(".home-page")`. It imports `HomePage.css` and `HomeMotion.css`.

#### `home/components/Hero.tsx`
- Renders `section#hero.ci-home-hero` > `.ci-home-hero__inner` (grid `minmax(0,1fr) minmax(422px,1fr)`, 1440 max, 0 80px padding, gap 20) with `.ci-home-hero__copy` (eyebrow `#82c441` 16px; h1 `clamp(46px,4.45vw,64px)` 700, lh 1.24, `#17181c`; `.ci-home-hero__description` with first p 600 `#30333a`, rest `#5f6268` 18px) and `.ci-home-hero__actions` (primary red 71px-tall 24px-radius button; secondary play-icon link). The right column `.ci-home-hero__visual` (`#f6f6f6` panel) holds the animation.
- CSS: top of `CallsInsightHeroAnimation.css` (lines 1–63) plus the 900/480 media blocks at 1535/1546.
- Assets: `assets/images/1_374.svg` (play icon, secondary button only).
- **Becomes:** the Home hero (`MarketingHero` is replaced). Left: eyebrow, h1, two description paragraphs, **one** `.ci-home-hero__primary` "Start on WhatsApp" → `ctaHref("home")`. Delete `.ci-home-hero__secondary`. The "See how it works ↓" text link may stay as a plain text link (not button styled). Right: the RightHand journey animation.

#### `home/components/hero-animation/CallsInsightHeroAnimation.tsx` (the "complete journey" illustration)
- Renders `figure.cih3-shell` (`container-type: inline-size`, width `min(100%,442px)`) > `.cih3-stage` (aspect 422/634, `#f6f6f6`, isolation). Contents:
  1. `svg.cih3-origin` (viewBox 422×634): a green capsule `#CFE4BA` (rx 141, drop shadow filter), 4 faint `#82C441` bars, the agent cutout photo clipped into the capsule, a dark caller bubble (`#232323`, avatar circle with photo) with the caller label + line, and a red agent reply bubble (`#DC425F`).
  2. Seven absolutely positioned scene `<section class="cih3-scene ...">` layers, each gated on and off by its own keyframe across one 64 s timeline:
     - `cih3-postcall`: card "Completed call / Post-call analysis" with a radar (`.cih3-radar` i/b/em spin + hit) and a status pill with `Wave` (15 bars, `cih3-wave-pulse`).
     - `cih3-critical`: kicker, replay bubble with a typing line plus underline, "PRICE came before VALUE" order chips, a red finding card.
     - `cih3-pattern`: heading, 3 `Metric` tiles (value + label), a verdict pill with a check.
     - `cih3-recurrence`: heading, 3 `AgentMatch` rows (initials badge, quote, "Same moment" tag), "+2 more", a summary pill.
     - `cih3-diagnosis`: heading, ordered list of 3 numbered causes, a result pill.
     - `cih3-proof`: heading, 3 step rows (weak/best/coach), a measure pill, a fake `button.cih3-assign`.
     - `cih3-monitor`: heading + copy, 3 numbered steps, a progress pill with a spinner (`cih3-progress-spin`).
  3. `.cih3-loop-next` pill ("Looping back"), then `figcaption.cih3-sr-only`.
- Internal subcomponents: `Wave({light})`, `Metric({value,label})`, `AgentMatch({initials,quote})`.
- Props: none. Reads `?ciHeroTime=<s>` (window-guarded, SSR safe) → sets `--cih3-delay: -(t % 64)s` and `--cih3-play-state: paused`. This seek feature is how storyboard frames were captured. It is also a free way to render **static frames** of any scene.
- CSS:
  - `CallsInsightHeroAnimation.css`: ~90 `@keyframes` (`cih3-*-gate`, `cih3-*-life`, the spin/pulse loops). Every animated node uses `animation: <name> 64s var(--cih3-delay) linear infinite both; animation-play-state: var(--cih3-play-state)`, and the timing lives in keyframe percentages. Sizes inside scenes are in `cqw` (container query units), so the whole stage scales with its width. Reduced-motion block at 1613: hides origin and scenes and shows only `.cih3-monitor` fully composed. A second "refined popup motion" block starts at 1624 and **re-declares** several keyframes (later ones win: caller, reply, postcall-card, replay, finding, metrics, verdict, agent-match, cause, proof, monitor steps). Copy the file whole and in order.
  - `CallsInsightHeroTypewriter.css`: a clip-path typewriter (`cih3-popup-copy-type`, `steps(32)`) applied to text inside popups, with per-element `--cih3-type-offset` seconds on the same 64 s clock.
- Assets: `assets/home-hero/original-agent.png` (1 MB cutout of a headset agent), `assets/home-hero/original-caller.jpg` (avatar). These are CI people. **Replace** with a dealer cutout and a buyer avatar (or a neutral initials avatar) of the same aspect, or keep them until Fahad supplies photos. Do not ship CI's "agent" as a property dealer without his sign-off.
- Animation technique: one master 64 s CSS timeline. Every element has its own `-life` keyframe whose percentages place it on the clock (1 s = 1.5625%). No JS timers. Scenes cross-fade with opacity/transform/clip-path; text "types" with stepped clip-path.
- Tailwind dependency: none. Plain CSS. Container queries need Chrome 105+, Safari 16+, Android WebView 105+, which is fine for PK Android traffic.
- **Becomes:** `src/components/site/hero-journey/RightHandHeroJourney.tsx` + `.css` + `Typewriter.css`. Rename the prefix `cih3-` → `rhj-` with a mechanical find/replace only (classes, keyframes, CSS vars, SVG ids). Keep every percentage, duration, easing, and cqw size. Same 7 scene slots, re-scripted to RightHand's journey (copy from the copy pass, Roman Urdu only inside bubbles):

  | CI slot | RightHand scene (same layout component) |
  |---|---|
  | origin: caller bubble + agent reply over capsule | Buyer WhatsApp at night, e.g. "DHA Phase 6, 1 kanal, demand kya hai?" (dark bubble); RightHand reply on the dealer's number (red bubble) "Ji, main check kar ke batata hoon" |
  | postcall card + radar + wave status | "Checking with the dealer" card: the stock being confirmed (plot, size, last demand), status pill "Asking the dealer..." |
  | critical: replay bubble + order chips + finding | One-tap ask to the dealer: bubble "Still 1.5 cr?" with the three chips `[Haan] [Rate badla] [Bik gaya]` in the order-chip slot; finding card → "Dealer tapped Haan" |
  | pattern: 3 metrics + verdict | Quote sent: "Demand 1.5 cr, confirmed at 9:40". Use the 3 metric tiles for plot facts (size / demand / confirmed time), **not statistics**. Verdict pill "Only confirmed demand is quoted" |
  | recurrence: 3 agent-match rows + "+2" | Warm buyers asking: 3 rows of initials + the buyer's question + a tag ("Wants visit", "Asked for file", "Token ready"), "+2 more buyers asked today" (clearly a sample day) |
  | diagnosis: numbered list + result | Handoff card to the dealer: 3 lines (buyer, what they want, best time to call) + result pill "Handed to you" |
  | proof: 3 steps + measure + assign button | Morning hot list: 3 numbered items (what buyers asked for), measure pill "New stock matched to 2 buyers", button slot → "Send to buyers" (decorative, `tabIndex=-1`) |
  | monitor: 3 steps + progress | Loop: "New stock added → matched to buyers → next buyer reply", progress pill "Next buyer message" |

  Any number in the animation is mock UI for one illustrative day. No percentages, no claims like "64% of calls". Update `aria-label` and `figcaption` to describe the RightHand journey.

#### `home/components/PeaceOfMind.tsx`
- Renders a dark (`#353848`) two-column section. Left: decorative shield SVGs (`.shield-bg` > `.shield-vector`, `.shield-pattern`), `.section-subtitle` (green `#cfe4ba` 20px), `.section-title` (white 50px 700), `.section-description` (white 70%, 556 max). Right: `.peace-of-mind-cards`, a vertical scroll column (900px tall, hidden scrollbar) of 3 `.feature-card` (`#4d526b`, 32px padding, 24px radius) each with an 80px `.feature-icon-wrapper` (`rgba(207,228,186,.2)`, 24 radius), h3 24px 600, p.
- CSS: `HomePage.css` 99–233; motion `HomeMotion.css` `.home-industry-motion*` (≈250–356): the shield fades in, the heading staggers, the cards slide in one after another (`home-industry-card-in`, `-icon-in`, `-copy-in`).
- Assets: `assets/images/1_437.svg`, `1_438.svg` (shield art), `1_459.svg`, `1_465.svg`, `1_472.svg` (icons, 4 KB each).
- **Becomes:** Home "Who it's for" / problem framing (dark): 3 cards, e.g. solo dealer, office with staff, dealer who posts on many groups. Also reused on `/features` for the "Ready now" vs "Coming soon" groups. Swap the icons only if a CI icon misrepresents the card (the shield works for "never invents a price").

#### `home/components/UnlockInsights.tsx`
- Renders a white section with a centred header (`.section-subtitle-green` `#82c441`, `.section-title-dark` 50px, `.section-description-dark`), a top AI-logo circle, and a 3-column `.insights-container`: left column with 2 `.insight-card`s (one video-thumbnail placeholder, one `chat-demo` with an agent bubble and a user bubble that **type character by character**), a middle timeline column with 3 `.timeline-dot`s, a right column with the "guidance" layered art (outer and inner orbit SVGs rotating around a person cutout, book badge, 2 orbit nodes).
- Internal `TypewriterText({text, className})`: splits into words and characters, each char a span with `--char-delay: index*34ms`; keyframe `home-detail-type-character`.
- CSS: `HomePage.css` 234–468; motion `HomeMotion.css` `.unlock-motion*` (≈357–517): header and cards stagger, chat bubbles in (`home-detail-chat-in`), typewriter, `home-guidance-orbit` rotation, art breathe.
- Assets: `I1_496_66_633.svg` (AI logo, CI flavour), `1_508.svg` (play), `1_517.svg` (agent icon), `guidance-person-foreground-v2.png` (932 KB woman on phone), `guidance-orbit-outer-complete.svg`, `1_589.svg`, `1_595.svg` (book), `1_596.svg`, `1_597.svg`.
- **Becomes:** Home "What it does" trio:
  - Card 1 "Answers buyers on your number": static mini thread (or the AI-logo circle replaced by the RightHand mark).
  - Card 2 "Asks you before it quotes": the typewriter chat. RightHand bubble "Still 1.5 cr?" and dealer bubble "Haan" (Roman Urdu inside the bubbles only).
  - Card 3 "Matches buyers to new stock": the orbit art. The person cutout should become a dealer photo if supplied; orbit nodes can carry chips like "10 marla", "Bahria".

#### `home/components/TransformOrganization.tsx`
- Renders a bento grid with 2 rows × 2 cards: `.transform-card.card-dark.transform-card--coach` (h4 + p + inline `success-ladder.svg?raw` ladder), `.card-primary.transform-card--practice` (416px red card, `.play-button-large` with a pulsing `.transform-play-ring`, p), `.card-dark.transform-card--benchmark` (inline `ChartBg.svg?raw` gauge/benchmark), and `.card-secondary.transform-card--measure.tranform-bg` (green `#cfe4ba` card with a `playbook-steps.svg` background image).
- CSS: `HomePage.css` 469–619 (`.transform-org-*`, `.transform-row`, `.transform-card`, `.card-dark/primary/secondary`, `.tranform-bg` [sic], `.card-content*`, `.play-button-large`); motion `HomeMotion.css` 1–249 plus the tail (`transform-sheen`, `-ladder-breathe`, `-play-pop`, `-play-ring`, `-benchmark-float`, `-line-draw`, `-node-pop`, `-gauge-sweep`, `-step-grow`, `-benchmark-gauge`, `-benchmark-needle`). The motion targets classes **inside** the raw SVGs, so the SVGs must be inlined (`?raw` + `dangerouslySetInnerHTML`), not used as `<img>`.
- Assets: `1_622.svg` (play), `ChartBg.svg` (44 KB), `success-ladder.svg` (48 KB), `playbook-steps.svg` (1.3 MB, CSS background, referenced as `../assets/images/playbook-steps.svg` from `HomePage.css`; fix the relative path after the move).
- **Becomes:** Home "After the reply" bento:
  - coach card → "Warm buyers come to you with a short card" (ladder = buyer warming up)
  - red practice card → "One tap to confirm: Haan / Rate badla / Bik gaya" (the play ring becomes a tap pulse)
  - benchmark card → "Morning hot list" (gauge art)
  - green measure card → "New stock matched to waiting buyers"

#### `home/components/ShowMeProof.tsx`
- Renders a white section with a centred green h4 and h2, two dark (`#353848`, `rounded-3xl`) cards side by side, each with inline animated SVG art on top and h3 + p below, then a red (`#DC425F`) conclusion band with a paragraph and inline `proof-animated.svg`.
- Built entirely from Tailwind utilities (`py-16 md:py-24 px-4 md:px-12 lg:px-24`, `text-2xl md:text-4xl lg:text-5xl`, `text-white/70`, `!pt-0`, `!pb-0`, `md:flex-row-reverse`, `max-w-6xl`). Motion classes `.home-proof-*` and `.proof-layer--*`, `.proof-check*` come from `HomeMotion.css` ≈518–1100 (`home-proof-receipt-*`, `home-proof-live-*`, orbit drift, bar rise, chart focus, piece settle).
- Assets: `Isolation_Mode.svg`, `Isolation_Mode (1).svg` (12 KB each), `proof-animated.svg` (108 KB, classed layers: `proof-layer--network`, `--ai-chip`, `--ai-glyph`, `--ai-pin-1..20`, `proof-check--1..3` chip/line/x, `proof-layer--brand` **which is a CI brand mark: remove or swap**). The SVG text is outlined paths, so the transcript and scorecard art cannot be relabelled by editing text.
- **Becomes:** Home "Proof visual: it quotes only what you confirmed". Card 1 "See the confirmation behind every quote" ("demand X, confirmed at T"). Card 2 "See what changed" (Rate badla → old demand withdrawn). Red band: "RightHand never invents a price. No confirmation, no quote." Keep the CI SVG art as generic evidence imagery, or replace it with RightHand-specific SVGs that keep the same class names so the motion still applies. Flag to Fahad: the CI art shows transcripts and scorecards, not WhatsApp.
- **Also becomes:** the Home pricing block (same two-dark-cards + red band layout, see 2.5).

#### `home/components/CtaTrial.tsx` + `PortraitBarsVisual.tsx`
- `PortraitBarsVisual({alt, className?, foregroundSrc, portraitFrame?})` renders a square or portrait canvas: a background shape, 8 bars (`.portrait-bars-visual__bars span`, positioned by `:nth-child` percentages), and a foreground cutout image. Motion `home-portrait-bar-pop` on reveal. CSS lives in `HomeMotion.css` (≈854–900, `.portrait-bars-visual*`, `.home-portrait-motion*`).
- `CtaTrial` renders a two-column section: the portrait visual (desktop only) plus copy (`.section-subtitle`, `.section-title`, a bullet `ul` with `.dot` spans, `.cta-button-large`). CSS: `HomePage.css` 620–672 (`.cta-trial-section`, `.cta-trial-container`, `.cta-content-side`, `.dot`).
- Assets: `outcome-woman-foreground.png` (596 KB cutout).
- **Becomes:** Home "Set up in one visit" (bullets: Varcaz staff visit, link your number by coexistence, add stock, done) with its own CTA (a separate view). Reuse it on `/onboarding` for "What you need". The cutout should become a dealer or office photo when supplied.

#### `home/components/Pricing.tsx` (despite the name, this is a 6-step process)
- Renders a dark section with a centred header and two columns: the left `.pricing-steps` list (title + big step number; the active step is bold with a green number; `.pricing-step-divider` lines; click to activate), the right `.pricing-details` (keyed on the active step, so it re-animates; `.pricing-image-placeholder` 360px panel with a `Background.png` cover, description, `.plan-button` outline link).
- State: `activeStep` (default 3). Data: a `steps[]` array inside.
- CSS: `HomePage.css` 673–819; motion `.home-pricing-motion`, `home-pricing-detail-in`, `home-detail-number-pulse`.
- Assets: `assets/images/Background.png` (80 KB, generic dark texture).
- **Becomes:** Home "How it works" (6 steps): buyer messages → RightHand replies on your number → asks you to confirm → quotes confirmed demand → hands the warm buyer to you → morning hot list and matching. The image placeholder shows the **matching static frame of the journey animation** (render `RightHandHeroJourney` with a `seek` prop, paused at that scene's second). This reuses CI's own component instead of inventing one. Remove the `.plan-button` (one CTA per view) or make it a text link to `/how-it-works`. Also reused on `/onboarding` for the onboarding steps and on `/how-it-works` for the loop.

#### `home/components/FAQ.tsx`
- Renders a light (`#f6f6f6`) section with a centred header and a list of dark accordion items (`#353848`, 24 radius). The question row has a 48px round toggle with plus/minus SVG icons (active toggle turns red). Single open item, default id 1.
- CSS: `HomePage.css` 961–1029 (`.faq-section`, `.faq-header`, `.faq-list`, `.faq-item(.open)`, `.faq-question`, `.faq-toggle(.active)`, `.faq-answer`).
- Assets: `I1_857_146_1576_146_1564.svg` (plus), `I1_858_146_1580_146_1567.svg` (minus).
- Port fixes (behaviour, not design): make the whole question a `<button aria-expanded aria-controls>` (CI nests a button inside a clickable div); drop `dangerouslySetInnerHTML` and render text; keep answers in the DOM (hidden) so the prerender and `FaqJsonLd` see them.
- **Becomes:** `FaqAccordion` on Home, /how-it-works and /onboarding (content from `faq.en.ts`), keeping the data-note links to /privacy and /data-deletion below the list.

#### `home/components/Partner.tsx`
- The same pattern as CtaTrial, mirrored: `PortraitBarsVisual` with `portraitFrame`, plus subtitle, title, description, `.cta-button-large`. CSS `HomePage.css` 1030–1061 (`.partner-section` light bg, 0 80px 140px).
- Assets: `partner-woman-foreground.png` (1 MB).
- **Becomes:** Home final CTA (replaces `CtaBand`): "Start on WhatsApp" with the trust line (first month PKR 5,000, no card, Meta/AWS costs on Varcaz).

### 2.3 Revenue Leaks page (`security/`, route `/where-revenue-leaks`)

Root `div.sec-page-container`, imports `Security.css`. Order: dark Header → Hero → DigitalFootprint → Threatscape → CTASecure → CTAActivate → CTAFinal → Footer. The motion follows `docs/storyboards/revenue-leaks/MOTION-SPEC.md`: portal hero bubbles 650–900 ms, radial sequence under 1.3 s, bars with a 105 ms stagger; the final state must equal the static design.

#### `security/components/Hero.tsx`
- Renders a dark (`#131313`, 80px padding) flex hero: subtitle `#cfe4ba` 20px, h1 white 58px 700 lh 1.2, description white 70% 18px, `.sec-button.sec-hero-button` (red, 24 radius, 22px 32px). Right: `<img src={heroImg + "#revenue-leak-hero"}>` once it is in view.
- Animation technique: the SVG holds its own `<style>` with `#revenue-leak-hero:target .revenue-bubble-a/b/c {...}`. Changing the img URL fragment triggers the internal CSS animation. IntersectionObserver threshold .3.
- CSS: `Security.css` 78–205 (`.sec-hero-*`, `.sec-shield-img-1..5`).
- Assets: `assets/images/agents-crisis-hero.svg` (28 KB, contains `<style>` + keyframes).
- **Becomes:** the `/how-it-works` hero (dark): "From a buyer's message to a site visit". Visual: the RightHand journey animation (preferred, it tells the whole loop), or a re-labelled copy of `agents-crisis-hero.svg` whose bubbles carry buyer questions ("Demand?", "Location?", "File ready?") emerging from the portal. Same fragment trick.

#### `security/components/DigitalFootprint.tsx`
- Renders a dark (`#232323`) section with a centred header, then a radial graph: a centre node (`.sec-center-node` + `.sec-center-pulse` + icon) and 8 `.sec-threat-card`s placed on a circle using CSS vars `--angle` (rad), `--connector-angle` (deg), `--threat-order` (index), each with a `.sec-threat-connector` line and a `.sec-threat-content` (icon in `.sec-threat-icon-bg`, label). It adds `.sec-footprint-graph--active` on intersect (threshold .28).
- CSS: `Security.css` 2023–2340 (the second, authoritative `.sec-footprint-*` block; the 206–403 block is older and partly overridden) plus 2400–2470 (`sec-center-wake` 560 ms, `sec-threat-connector-enter`, `sec-threat-card-enter` 420 ms with `calc(var(--threat-order) * …)` delays).
- Assets: `security/123_2004.svg` (face outline centre), 8 icons `security/I123_20xx_….svg`.
- **Becomes:** the Home "Where buyers leak" problem section, and/or `/how-it-works` "Everything RightHand handles". 8 leak labels, plain and true, e.g. "Late-night message, no reply", "Old demand quoted", "Sold plot still offered", "Buyer asks 5 dealers", "Voice note unanswered", "Staff forget to update", "Hot buyer goes cold", "New stock, no one told". Centre icon → RightHand mark.

#### `security/components/Threatscape.tsx`
- Renders a black (`#131313`) section: header, a chart area with "monster" background SVGs (`.sec-monster-img-1..3`, `.sec-monster-eyes`), an info box, a **recharts** `BarChart` (6 bars, `XAxis` labels only, no values shown, custom `RevenueBarShape` path with a 28px top radius, gradient `#dc425f → #6c1b2a`, class `sec-revenue-bar--active` triggers `sec-revenue-bar-rise` 720 ms with a `--bar-order` stagger), and a highlight stat box.
- CSS: `Security.css` 404–896 (`.sec-threatscape-*`, `.sec-monster-*`, `.sec-info-box`, `.sec-stats-highlight`, `.sec-countdown-number`, recharts focus fixes) plus 2420–2490.
- Assets: `security/123_2036.svg`, `123_2046.svg`, `123_2047.svg`, `123_2055.svg`.
- npm: `recharts` (RightHand already has ^3.3.0).
- **SSR blocker:** `height: window.innerWidth < 600 ? 450 : 700` runs during render and **crashes `renderToString`** in `prerender.mjs`. Port with CSS height (`h-[450px] sm:h-[700px]`). `ResponsiveContainer` renders empty at SSR, which is acceptable. Also drop the global document click/blur handler.
- **Becomes:** `/how-it-works` "What one slow reply costs": 6 bars labelled "Buyer messages", "No reply for an hour", "Asks another dealer", "Visits their plot", "Pays token there", "Same thing next week". Heights are illustrative only, no values (CI shows none either). Monster art may stay as is (generic).

#### `security/components/CTASecure.tsx` → `shared/CardCTA` (see 2.1).
**Becomes:** `/how-it-works` "Why a price list in a chatbot isn't enough" (confirmed demand vs stale list).

#### `security/components/CTAActivate.tsx`
- Two columns, no button: subtitle, title, description, and a person image (desktop only). CSS `Security.css` 1698–1812 (`.sec-cta-activate-*`, `.sec-person-*`).
- Assets: `security/image (9).png` (668 KB).
- **Becomes:** `/how-it-works` "Your phone stays yours" (coexistence: the dealer keeps the WhatsApp Business app; RightHand messages only the dealer and registered staff). It carries no CTA, which keeps the page within one CTA per view.

#### `security/components/CTAFinal.tsx`
- Two columns: woman image (desktop) plus h2, description, `.sec-button.sec-cta-final-button` → `/demo`. CSS `Security.css` 1813–1910.
- Assets: `security/image (10).png` (1 MB).
- **Becomes:** the closing CTA on `/how-it-works`, `/features`, `/onboarding` → `ctaHref(context)`.

### 2.4 About page (`about/`)

#### `about/About.tsx` (inner `Section` + exported `AboutSection`)
- `Section({subtitle, title, paragraphs[], image, reverse?})` renders a two-column row (reverse flips it): green h4 (16/20px), huge h2 (38/64px `#232323`), grey paragraphs 18px `#6A6969`. The image column has a blurred `about-bg-shape` blob, the image with `rounded-[40px]`, and an `.about-logo-orbit` overlay: a dark rim cover plus red and green conic-gradient arcs, masked into rings, rotating (`about-logo-red-orbit` 6.8 s, `about-logo-green-orbit` 8.4 s reverse; reduced motion stops them).
- `AboutSection` wraps one Section inside a white block with `md:border-l-6 md:pl-10 border-[#CFE4BA]` (a green left rule).
- CSS: `about/AboutSection.css` (all 115 lines). The `.about-bg-shape` color comes from a later rule or utility: verify in the browser.
- Assets: `about/right-image (2).png` (540 KB). The orbit is positioned (48.2% / 47%) to sit over the CI logo **inside that photo**. With a different image, the orbit must be re-positioned or the image must carry the RightHand mark at the same spot.
- **Becomes:** `/features` feature groups. One `Section` per group (Answering buyers, Confirming stock, Handoff and hot list, Matching, Service by Varcaz staff), alternating `reverse`, each with "Ready" / "Coming soon" chips in the paragraph area (no new chip design: use the CI pill style from `.cih3-*` small pills or plain text). The green left rule wraps the group list.

#### `about/CTAAbout.tsx` → `CardCTA` with About copy. **Becomes:** the `/features` closing block.

### 2.5 Section-to-page plan (summary)

**Home `/`** (`ctaContext="home"`)
1. SiteNav ← `shared/Header` (CTA appears only after the hero CTA leaves view)
2. Hero + journey animation ← `home/components/Hero` + `CallsInsightHeroAnimation`
3. Leak / problem ← `security/DigitalFootprint` (radial, dark) or `home/PeaceOfMind` (dark 3 cards). Recommend the radial on Home, PeaceOfMind for "who it's for"
4. What it does ← `home/UnlockInsights` (typewriter chat + orbit art)
5. How it works ← `home/Pricing` (6 clickable steps, detail = paused journey frame)
6. After the reply (handoff, one tap, hot list, matching) ← `home/TransformOrganization` bento
7. Proof visual (confirmed demand) ← `home/ShowMeProof`
8. Pricing ← `ShowMeProof` layout: 2 dark cards Solo PKR 15,000/mo and Office PKR 25,000/mo (no button in either card), red band "First month PKR 5,000 · No credit card · All Meta and AWS costs on Varcaz" + the one CTA. `PricingBlock` content from `pricing.en.ts`
9. FAQ ← `home/FAQ`
10. Final CTA ← `home/Partner` (PortraitBarsVisual)
11. SiteFooter ← `shared/Footer`

**/how-it-works** (dark-hero page built from the Revenue Leaks pattern)
dark SiteNav → `sec Hero` (journey animation or relabelled portal SVG) → `home/Pricing` steps (the full loop) → `DigitalFootprint` radial (what it handles) → `Threatscape` bars (cost of a slow reply) → `CardCTA` (why confirmed demand) → `CTAActivate` (your phone stays yours, owners/limits) → FAQ (`howItWorksFaq`) → `CTAFinal`.

**/features** (About pattern)
`shared/Hero` (light) → `PeaceOfMind` (ready-now cards) → `About Section` × N alternating per feature group → `CardCTA` closing.

**/onboarding** (About + Home steps pattern)
`shared/Hero` (light, "Set up in one visit") → `CtaTrial` bullets (fit check / what you need) → `home/Pricing` steps (onboarding steps, detail panel = images) → `CTAActivate` (what stays the same) → FAQ (`onboardingFaq`) → `CTAFinal`.

**Not ported:** `Contact/*`, `demo/*` (forms posting to `services/api.ts`), `styles/forms.css`. The RightHand CTA is WhatsApp/email only. `demo/Demo.tsx` `EvidenceVisual` (`.demo-v2-*` in `Demo.css`) is an optional extra illustration source, not needed.

**Retire after the port** (v1 home-made components): `MarketingHero`, `CtaBand`, `Section`, `Cards`, `Chip`, `StepList`, `FeatureGroup`, `ChatMock`, `ControlCardMock`, `Pricing` (site), `FaqAccordion` (the old one), plus the `site-h1/h2/lead` classes in `site.css`. Keep `CtaButton` only as a thin wrapper that renders CI's `.ci-home-hero__primary` / `.cta-button-large` / `.cta-button` with `href={ctaHref(ctx)}`. Keep `JsonLd`, `SiteLayout` (shell), `MobileCtaBar` (restyled as a CI `.cta-button`, shown only when no other CTA is in view), `RichText`.

---

## 3. Design tokens (from CI)

### Colors
| Token | Value | Use |
|---|---|---|
| primary | `#dc425f` | CTA buttons, agent reply bubble, active toggle, red cards, bar gradient top |
| primary-dark (hover) | `#c52f4c` (`.cta-button-large`); `#c93451` (hero primary); `#c73a54` (sec buttons) | hovers |
| secondary (light green) | `#cfe4ba` | subtitles on dark, green cards, capsule, arcs |
| secondary-dark (green) | `#82c441` | subtitles on light (`.section-subtitle-green`, hero eyebrow), bars |
| dark-bg | `#353848` | dark sections, FAQ items, footer, proof cards |
| dark-card | `#4d526b` | feature cards on dark |
| text-dark | `#232323` | headings on light, caller bubble |
| hero h1 | `#17181c`; hero lead `#30333a`; hero body `#5f6268`; secondary link `#555961` | hero only |
| text-gray | `#6a6969` | body on light (About) |
| light-bg | `#f6f6f6` | FAQ and partner sections, hero visual panel, stage |
| near-black | `#131313` (sec hero, threatscape), `#232323` (footprint) | dark pages |
| white | `#ffffff`; body-on-dark `rgba(255,255,255,.7)`; outline `rgba(255,255,255,.4)`; dividers `rgba(255,255,255,.1)` | |
| bar gradient | `#dc425f → #6c1b2a` (normal), `#b42e45 → #4e1220` (highlight) | Threatscape |
| tints | `rgba(207,228,186,.2)` icon wells; `#fff0f3` / `#ffe4e9` pink tints in the hero popups | |

RightHand's `index.css` already carries the same palette as RGB channels (`--color-primary-500` = `#dc425f`, `--color-secondary-500` = `#82c441`, `--color-secondary-100` = `#cfe4ba`, `--color-neutral-700` = `#353848`, `--color-neutral-800` = `#232323`, `--color-neutral-50` = `#f6f6f6`, `--color-neutral-500` = `#6a6969`, `--color-neutral-900` = `#131313`). Add CI's **hex** vars too, because the copied CSS uses them: `--color-primary`, `--color-primary-dark`, `--color-secondary`, `--color-secondary-dark`, `--color-dark-bg`, `--color-dark-card`, `--color-text-dark`, `--color-text-light`, `--color-text-gray`, `--color-light-bg`, `--font-primary: "Poppins"`, `--font-brand: "Univers", sans-serif`. These names do not clash with RightHand's existing vars (`--color-primary-500` etc.).

### Gradients
- Bars: `linear-gradient(180deg, #dc425f 0%, #6c1b2a 100%)` (+ `#c33750→#5b1626`, `#b42e45→#4e1220`)
- About orbit arcs: `conic-gradient(from 208deg, transparent 0 14deg, rgba(220,66,95,.28) 22deg, #dc425f 38deg 76deg, rgba(220,66,95,.35) 86deg, transparent 96deg 360deg)` and the green `from 24deg … #cfe4ba 42deg 72deg …`, masked by `radial-gradient(farthest-side, transparent calc(100% - 8px), #000 calc(100% - 7px) 100%)`
- Dark glass: `linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.025))`; sheen `linear-gradient(115deg, transparent 40%, rgba(207,228,186,.08) 50%, transparent 60%)`
- Soft glow: `radial-gradient(circle at 15% 18%, rgba(207,228,186,.13), transparent 32%)`, `radial-gradient(circle at 79% 34%, rgba(130,196,65,.12), transparent 30%)`
- Pink cards in the hero: `linear-gradient(180deg,#fff 0%,#fff6f8 100%)`, `#fff0f4`

### Radii
24px (cards, buttons, FAQ items: dominant), 16px (image placeholder, plan button), 50% (dots, toggles), 40px (About image), `rounded-3xl` = 24px (proof cards), 8px (`.cta-button` header), 999px (pills), `5cqw` / `4cqw` / `3cqw` (hero popups).

### Shadows
- Hero popups: `0 3cqw 9cqw rgba(31,33,35,.18)`, `0 2cqw 6cqw rgba(48,66,35,.08)`, red `0 3cqw 8cqw rgba(220,66,95,.24)`
- Capsule: SVG `feDropShadow dx=7 dy=16 stdDeviation=15.65 flood #CFE4BA .46`
- Cards on light: `0px 4px 80px 0px rgba(15,26,67,.05)`, `0 8px 24px rgba(0,0,0,.08)`
- Dark stage panels: `0 34px 90px rgba(0,0,0,.35)`, `0 30px 70px rgba(0,0,0,.32)`
- Red glow: `0 12px 28px rgba(220,66,95,.25)`, `0 0 20px rgba(220,66,95,.3)`

### Typography
- Poppins 400/500/600/700 everywhere (`font-[Poppins]` on roots). Montserrat 600 is loaded but barely used. Univers Bold (local TTF) is used only for the brand wordmark.
- Scale: hero h1 `clamp(46px, 4.45vw, 64px)` / 700 / lh 1.24 / ls -.01em; page h1 (sec) 58px / 1.2; section title 50px / 700 / 1.3; About h2 64px (38 mobile); subtitle/eyebrow 20px 400 (hero 16px); card h3 24px 600; step title 24px; body 16px / 1.5 (hero and About 18px); small 14px.
- Section rhythm: `padding: 140px 80px` desktop, inner max width 1440, header-to-content gap 48–80px. Mobile overrides are in the `@media (max-width:768px)` blocks (≈20px gutters).
- **Font loading gap:** RightHand currently loads **no** Poppins (index.css comment: no third-party font request). CI pulls Google Fonts. Decide: self-host Poppins woff2 (e.g. `@fontsource/poppins` 400/500/600/700, a new npm dep) or add the Google Fonts `<link>` in `index.html`. Without it the copied design falls back to Helvetica/system and will not match. Univers: `UniversBold.ttf` is a commercial typeface; check the licence before copying, or set the RightHand wordmark in Poppins 700 / use the brand SVG.

### Motion conventions
- Easing: `--motion-ease: cubic-bezier(.16,.9,.22,1)`; sec: `cubic-bezier(0.16,1,0.3,1)`, pop `cubic-bezier(0.2,0.9,0.25,1.18)`.
- Reveal: `opacity 0 → 1`, `translateY(28px) scale(.985) → none`, .72 s / .9 s, children staggered by .1 s.
- Hero: one 64 s linear master clock, `animation-fill-mode: both`, stepped clip-path typing.
- Every motion file has a `prefers-reduced-motion: reduce` block that shows the final composed state.

---

## 4. Tailwind 4 → Tailwind 3 and stack translation

The CI CSS files are **plain CSS**: no `@apply`, `@theme`, `@utility`, `@layer`, `@custom-variant`, `color-mix()`, or `oklch` (verified by grep). They can be copied as is and imported as ordinary CSS (after `index.css`). The translation work is limited to the Tailwind utilities used in the TSX and to global resets:

| Item | CI (TW4) | RightHand (TW3) action |
|---|---|---|
| Entry | `@import "tailwindcss";` in `index.css` | Do **not** copy; RightHand uses `@tailwind base/components/utilities` |
| `md:border-l-6` (About) | arbitrary numeric border width is valid in v4 | `md:border-l-[6px]` |
| `rounded-lg`, `rounded-md`, `rounded-sm`, `rounded-xl` | v4 defaults (lg 8px, xl 12px) | RightHand's config **overrides** them: sm 8, md 12, lg 16, xl 24. CTAFinal image `rounded-lg` → `rounded-[8px]`. `rounded-3xl` (24px) and `rounded-full` are unchanged |
| `shadow-sm/md/lg` | v4 scale | overridden by RightHand vars; use arbitrary `shadow-[...]` if a CI element relies on one (none in the ported TSX) |
| `text-gray-900`, `text-gray-700`, `text-gray-600`, `text-gray-500`, `text-gray-800` | v4 oklch grays | v3 hex grays exist (only `extend` is used). Visually close. For exact match use `text-[#101828]`, `text-[#364153]`, `text-[#4a5565]`, `text-[#6a7282]`, `text-[#1e2939]` |
| `!pt-0`, `md:!grid`, `!grid-cols-2`, `!justify-center` | v4 still accepts the leading `!` | works in v3 as is |
| `space-y-3.5`, `w-fit`, `h-[auto]`, `z-[2]`, `text-white/70`, `font-[Poppins]`, `max-w-6xl`, `lg:flex-row` | | all valid in v3. `text-white/70` works because RightHand `white.DEFAULT` uses `<alpha-value>` |
| Preflight differences | v4: default border color `currentColor`, buttons `cursor: default`, placeholder 50% current color | v3: border default gray-200. CI TSX always sets explicit border colors, and CI `index.css` sets `button { cursor: pointer }`, so copy that rule |
| CI global resets in `index.css` | `.container {max-width:1440px; padding:0}`, `section {overflow:hidden}`, `a {color:inherit; text-decoration:none}`, `h1..p {margin:0}`, `ul {list-style:none}` | **Scope** them under `.rh-site` (the SiteLayout root). `.container` clashes with Tailwind's `container` utility: rename it to `.rh-container` in the copied markup. The legal pages must not inherit `section{overflow:hidden}` |
| Container queries (`container-type`, `cqw`) | plain CSS | no plugin needed |
| `?raw` SVG imports + `dangerouslySetInnerHTML` | Vite 7 | works in Vite 5 and in the SSR build. Add `declare module "*.svg?raw"` if TS complains (`vite/client` types already cover `?raw`) |
| `@/` alias | yes | same alias exists |
| Vite 7 `@tailwindcss/vite` | | not needed |

npm packages: none new for the components. `recharts` is already present. Optional: `@fontsource/poppins` (font decision above). Do not add chart.js, cytoscape or framer-motion.

### SSR / prerender checklist (`scripts/prerender.mjs` calls `renderToString` per route)
- `Threatscape`: `window.innerWidth` during render → **must fix** (CSS heights).
- `CallsInsightHeroAnimation`: guarded `typeof window` → OK. In RightHand, replace the `?ciHeroTime` query read with a `seek?: number` prop. The prerender then outputs `--rhj-delay: 0s`. Avoid a hydration mismatch by reading the query param in `useEffect` only (or drop it).
- `useScrollReveal`, `DigitalFootprint`, `sec Hero`: observers live in `useEffect` → OK.
- `Header` uses `useLocation` → OK under `StaticRouter`.
- Duplicate `id="hero"` across components → keep one per page.
- Global reduced-motion conflict: RightHand `site.css` forces `animation-duration: .01ms !important` on `*` under reduced motion. With `fill-mode: both`, the 64 s hero would jump to its last keyframe (likely blank). Exclude `.rhj-stage *` from that rule, or remove the rule and rely on CI's own per-component reduced-motion blocks.

---

## 5. Copy verbatim (the porter must not redesign these)

Copy byte for byte from the CI repo into this repo (apply only the `cih3-`→`rhj-` prefix rename, asset path fixes, and the `.rh-site` scoping noted above). Do not edit percentages, durations, sizes, or colors.

CSS
1. `home/components/hero-animation/CallsInsightHeroAnimation.css` (whole file, keep order: the later keyframe re-declarations must win)
2. `home/components/hero-animation/CallsInsightHeroTypewriter.css`
3. `home/HomePage.css` (section styles, buttons, FAQ, footer, media queries; strip unused testimonials/subscribe/notification blocks only if you also confirm nothing references them)
4. `home/HomeMotion.css` (all reveal and detail motion, PortraitBarsVisual)
5. `security/Security.css`: the blocks for header (1–77), hero (78–205), footprint (2023–2340 + keyframes), threatscape (404–896), cta-secure (1502–1605), cta-activate (1698–1812), cta-final (1813–1910), mobile menu (2341–2400), bar/radial motion (2400–2492)
6. `about/AboutSection.css`
7. `shared/Header.css`
8. The `:root` hex vars, `@font-face`, and resets from `index.css` (scoped)

TSX structure (markup and class names kept; copy, data and links replaced)
9. `CallsInsightHeroAnimation.tsx` (incl. `Wave`, `Metric`, `AgentMatch`, the SVG origin geometry, clip paths, filter)
10. `home/components/Hero.tsx`, `PeaceOfMind.tsx`, `UnlockInsights.tsx` (incl. `TypewriterText`), `TransformOrganization.tsx`, `ShowMeProof.tsx`, `CtaTrial.tsx`, `PortraitBarsVisual.tsx`, `Pricing.tsx`, `FAQ.tsx`, `Partner.tsx`
11. `security/components/Hero.tsx`, `DigitalFootprint.tsx` (the angle math), `Threatscape.tsx` (`RevenueBarShape`, gradients), `CTAActivate.tsx`, `CTAFinal.tsx`
12. `about/About.tsx` (`Section` with the logo orbit), `shared/CardCTA.tsx`, `shared/Hero.tsx`, `shared/Header.tsx`, `shared/Footer.tsx`
13. `shared/useScrollReveal.ts` (unchanged)

Assets (copy into `src/assets/site/ci/…`, keep file names so the CSS references still resolve)
14. Animated / classed SVGs (motion depends on their internal classes): `ChartBg.svg`, `success-ladder.svg`, `proof-animated.svg` (remove or swap the `proof-layer--brand` group), `Isolation_Mode.svg`, `Isolation_Mode (1).svg`, `agents-crisis-hero.svg`, `playbook-steps.svg`
15. Icons and decor: `1_374.svg`, `1_437.svg`, `1_438.svg`, `1_459.svg`, `1_465.svg`, `1_472.svg`, `1_508.svg`, `1_517.svg`, `1_589.svg`, `1_595.svg`, `1_596.svg`, `1_597.svg`, `1_622.svg`, `guidance-orbit-outer-complete.svg`, `I1_857_146_1576_146_1564.svg` (plus), `I1_858_146_1580_146_1567.svg` (minus), `Background.png`, `security/123_2004.svg`, the 8 `security/I123_20xx_*.svg` icons, `security/123_2036.svg`, `123_2046.svg`, `123_2047.svg`, `123_2055.svg`
16. People photos and cutouts (copy only as placeholders, then **ask Fahad** for dealer/buyer replacements of the same size and crop): `home-hero/original-agent.png`, `home-hero/original-caller.jpg`, `guidance-person-foreground-v2.png`, `outcome-woman-foreground.png`, `partner-woman-foreground.png`, `image (5).png`, `security/image (9).png`, `security/image (10).png`, `about/right-image (2).png` (contains the CI logo under the orbit), `contacts/image (11).png`

Do **not** copy: `assets/Logo*.svg`, `Logo*.png`, `Light Logo.png` (CI brand), `I1_496_66_633.svg` if it reads as the CI mark (swap for the RightHand mark), `UniversBold.ttf` (until licence confirmed), `App.css`, `services/api.ts`, `Contact/*`, `demo/*`, `styles/forms.css`, any CI copy text, and the `/demo` / `app.callsinsight.com` links.

---

## 6. Repo rules that affect the port (from CLAUDE.md)

- Log every copied file in `docs/reference-from-calls-insights.md` (date, files, what was changed on the way in).
- File size limit is under 300 lines (hard limit 500). The CI CSS files are 1.5k–2.5k lines. Split each one by section when copying (e.g. `hero-journey/base.css`, `scenes-1.css`, `scenes-2.css`, `reduced-motion.css`; `home/sections/*.css`; `how/footprint.css`, `how/threatscape.css`). Keep the cascade order identical (import order = original file order). Record the split as the only structural change.
- Mobile first at 360px with 44px touch targets. CI is desktop first (`max-width` media queries, 80px gutters, 50px titles). Keep CI's rules but check every section at 360px. The 768/480 blocks must give 16–20px gutters, and the FAQ toggle (48px) and CTA buttons already meet 44px.
- Page weight: the CI people PNGs are 0.5–1.3 MB each and `playbook-steps.svg` is 1.3 MB. Convert the photos to WebP/AVIF at display size and lazy-load everything below the hero. The JS budget is unaffected (CSS animation only), but recharts adds ~90 KB gz to `/how-it-works`. Lazy-load that page's chart chunk.
- The "client-side rendering only" rule predates the prerender added in commit b5a6716. The prerender stays, so keep every ported component SSR safe (section 4).

## 7. Open items for Fahad / the lead

1. Photos: CI's people (call-centre agent, women on phones) do not depict Pakistani property dealers. Keep them as placeholders, or supply replacements?
2. `proof-animated.svg` and the `Isolation_Mode` art show transcripts and scorecards with a CI brand layer, with text outlined as paths. Keep them as generic art, or have RightHand versions drawn with the same layer classes?
3. Font: self-host Poppins (new dep `@fontsource/poppins`) or Google Fonts link? The Univers licence for the wordmark?
4. Header CTA behaviour (hidden until the hero CTA scrolls away) to satisfy one CTA per view. Same for `MobileCtaBar`.
