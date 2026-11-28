# Website v2 build contract

Branch `feat/website`. The foundation commit ports the Calls Insight (CI) shell, styles and section components, and wires every page to placeholder content and stub visuals. Parallel builders then replace exactly one stub each.

## The one rule

**Touch only the files you own.** If you need a change anywhere else (a type, a section, a page, CSS under `src/styles/ci/`), stop and report it to the orchestrator. Do not edit it yourself. Never modify `H:\Products\CallsInsights-Frontend-Public`. Never commit phone numbers, secrets or tokens. Never push, deploy or touch AWS.

Read before you start: `docs/website/copy-process.md`, `docs/website/product-facts.md` (the truth sheet: built vs coming soon, banned words), `docs/website/component-map.md`, and `CLAUDE.md`.

## Ownership

| # | Builder | Owns (only these) | Exports |
|---|---|---|---|
| 1 | hero-journey | `src/components/ci/hero-animation/RightHandHeroAnimation.tsx`, `RightHandHeroAnimation.css`, and new files under `src/components/ci/hero-animation/rhj/` | `RightHandHeroAnimation` |
| 2 | hero-how | `src/components/ci/hero-animation/JourneyStepsAnimation.tsx` (+ `JourneyStepsAnimation.css`) | `JourneyStepsAnimation` |
| 3 | hero-features | `src/components/ci/hero-animation/FeaturesHeroAnimation.tsx` (+ `.css`) | `FeaturesHeroAnimation` |
| 4 | visual-one-tap | `src/components/ci/visuals/OneTapConfirmVisual.tsx` (+ `.css`) | `OneTapConfirmVisual` |
| 5 | visual-handoff | `src/components/ci/visuals/HandoffCardVisual.tsx` (+ `.css`) | `HandoffCardVisual` |
| 6 | visual-demand-bars | `src/components/ci/visuals/DemandBarsVisual.tsx` (+ `.css`) | `DemandBarsVisual` |
| 7 | visual-onboarding | `src/components/ci/visuals/OnboardingPhoneVisual.tsx` (+ `.css`) | `OnboardingPhoneVisual` |
| 8 | visual-night | `src/components/ci/visuals/NightLeakVisual.tsx` (+ `.css`) | `NightLeakVisual` |
| 9 | visual-safety | `src/components/ci/visuals/SafetyRulesVisual.tsx` (+ `.css`) | `SafetyRulesVisual` |
| 10 | visual-tiles | `src/components/ci/visuals/FeatureTilesVisual.tsx` (+ `.css`) | `FeatureTilesVisual` |
| 11 | visual-pricing | `src/components/ci/visuals/PricingValueVisual.tsx` (+ `.css`) | `PricingValueVisual` |
| 12 | content-home | `src/content/site/v2/home.ts` | `homeContent: HomeContent` |
| 13 | content-how-it-works | `src/content/site/v2/howItWorks.ts` | `howItWorksContent: HowItWorksContent` |
| 14 | content-features | `src/content/site/v2/features.ts` | `featuresContent: FeaturesContent` |
| 15 | content-onboarding | `src/content/site/v2/onboarding.ts` | `onboardingContent: OnboardingContent` |
| 16 | content-faq-seo | `src/content/site/v2/faq.ts`, `src/content/site/v2/seo.ts` | `homeFaq`, `howItWorksFaq`, `onboardingFaq: FaqSectionContent`; `SEO: Record<string, PageSeo>` |

Foundation-owned (frozen for builders): `src/content/site/v2/types.ts`, `common.ts`, everything in `src/components/ci/` outside the stub files above (Header, Footer, CardCTA, CiCta, CiSiteLayout, sections/), `src/styles/ci/**`, `src/pages/**`, `src/index.css`, `index.html`, `src/main.tsx`, `src/entry-server.tsx`.

## Visual and animation interfaces

Every visual (rows 4-11):

```ts
export interface XVisualProps { className?: string }   // sizing classes from the slot only
export const XVisual = (props: XVisualProps) => JSX.Element; // named export, plus default export
```

Hero animations (rows 1-3):

```ts
export interface XAnimationProps {
  seek?: number;      // freeze at this second (delay -(seek % duration)s, paused); used for static frames
  className?: string;
}
```

You may add **optional** props. Do not make any prop required, rename the export, or rename the file; the pages already render `<X />` (and `<RightHandHeroAnimation seek={t} />` for the six home step frames, seconds `[4, 12, 20, 28, 44, 52]`). Each stub's doc comment says what it shows and which slot it fills. Mock text lives inside the visual file (Roman Urdu only in chat bubbles), and must match `product-facts.md` section 2 wording exactly. Each chat or card mock carries an "Illustrative" tag. Show listing details, never performance figures.

Slots: `RightHandHeroAnimation` → home hero right column (442px max, aspect 422/634) and the home step detail panel. `JourneyStepsAnimation` → `/how-it-works` dark hero. `FeaturesHeroAnimation` → `/features` light hero panel. `NightLeakVisual` → home "what it does" left top card. `OneTapConfirmVisual` → home bento red card, `/how-it-works` CardCTA, `/features` row "confirm". `HandoffCardVisual` → home bento wide dark card, `/features` row "handoff". `DemandBarsVisual` → home bento dark card, `/features` row "hotlist". `PricingValueVisual` → red pricing band (home, `/onboarding`). `OnboardingPhoneVisual` → `/onboarding` hero. `SafetyRulesVisual` → `/how-it-works` "your phone stays yours". `FeatureTilesVisual` → `/features` row "answer".

## Content interfaces (`src/content/site/v2/types.ts`)

`CtaContent {label, context}`; `CardText {title, body}`; `SectionHead {eyebrow, title, description}`; `FaqItem {q, a}`; `LinkItem {label, to}`.
Sections: `HomeHeroContent {eyebrow, title, paragraphs[], cta}`, `PageHeroContent {eyebrow, title, description, details?, cta}`, `DarkHeroContent {eyebrow, title, description, cta?}`, `WhoForContent` (+ `cards[] {title, body, icon: personal|guidance|coverage}`), `WhatItDoesContent` (+ `outcome`, `repeat {chat {assistant, dealer}}`, `compare {artLabel}`), `StepsContent` (+ `steps[] {title, body}`, `defaultStep`, `cta?`), `AfterReplyContent` (+ `coach`, `practice {body}`, `benchmark`, `measure`), `ProofContent {eyebrow, title, cards[2], band}`, `PricingContent` (+ `plans[2] {name, price, period, line, bullets[]}`, `band {lines[], cta}`), `SetupContent {eyebrow, title, bullets[], cta?, imageAlt}`, `FinalCtaContent` (+ `cta`, `imageAlt`), `FaqSectionContent` (+ `items[]`, `note?`), `LeakRadialContent` (+ `centerLabel`, `items[8] {id, label}`), `CostBarsContent` (+ `infoBox`, `bars[6] {label, value}`, `highlight {kicker, text}`, `chartLabel`), `CardCtaContent` (+ `cta`, `imageAlt`), `SplitNoteContent` (+ `imageAlt`), `ClosingCtaContent {title, description, cta, imageAlt}`, `FeatureRowsContent {rows[] {id, eyebrow, title, paragraphs[]}}`.
Pages: `HomeContent {hero, leaks, whatItDoes, steps, afterReply, proof, pricing, setup, finalCta}`, `HowItWorksContent {hero, steps, handles, costBars, why, phone, closing}`, `FeaturesContent {hero, whoFor, rows, closing}` (row ids `answer`, `confirm`, `handoff`, `hotlist` are mapped to visuals by the page; keep them), `OnboardingContent {hero, setup, steps, same, closing}` (pricing comes from `homeContent.pricing`). `PageSeo {path, title, description, noindex?}`; SEO keys are the routes and must not change.

Copy limits: eyebrow 3-7 words, heading 5-13, support 15-35, card title 3-7, card body 12-25, FAQ answers 20-35. Every CTA label is "Start on WhatsApp" with the page's `CtaContext`.

## CSS conventions

- CI CSS is copied verbatim into `src/styles/ci/` (split under 300 lines, original order, bundled by `src/styles/ci/index.ts`). CI class names are kept as is; do not restyle them.
- Your own CSS lives in your sibling `.css` file, imported by your component, with every class and keyframe prefixed: `rhj-` (hero journey), `rhjs-`, `rhfh-`, and `rh-<kebab-name>-` for visuals (e.g. `rh-one-tap-confirm-`). Keep files under 300 lines; split into more owned files if needed.
- Copy CI patterns (colours `#dc425f` coral for action or loss, `#82c441`/`#cfe4ba` green for the fix, `#353848`/`#232323` darks, `#f6f6f6` panels, 24px radii, Poppins 400/600/700). Easing `cubic-bezier(.22,1,.36,1)` (`var(--ci-ease-out)`), pops `(.16,.9,.22,1.12)` (`var(--ci-ease-pop)`).
- Motion: pure CSS keyframes. Reveal when an ancestor `[data-reveal]` gets `.is-visible`, or with your own IntersectionObserver (threshold about .18-.3). Root of a self-managed loop gets `ci-motion-own` and its own `prefers-reduced-motion` block that shows the final resolved frame; everything else is snapped to its end state by `src/index.css`.
- Tailwind 3 here: `font-bold` is 600 and `rounded-sm/md/lg/xl` are remapped, so use `font-[700]` and `rounded-[Npx]`.
- SSR safe: no `window` or `document` during render (pages are prerendered).

## Running

```
cd H:\Varcaz-Dealers\Varcaz-Dealers-Customer-Frontend
npm run dev                     # http://localhost:5173
VITE_SALES_WHATSAPP=<digits> npm run -s build   # env only, never in a file
npx eslint <your files>
```

Before handing back: build passes, lint is clean on your files, you checked 360px and 1440px widths, and reduced motion shows a complete frame. Commit only your files (`git add <your files>`), conventional message, author "Fahad <90320500+mfahadm8@users.noreply.github.com>", trailer `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Do not push.

## Open decisions for Fahad (do not resolve in a builder)

1. CI photos (agent, women on phones) are placeholders in CardCTA, SplitNote, ClosingCta, Setup, FinalCta and the "compare" orbit art; replace with dealer photos or keep?
2. Poppins loads from Google Fonts (`index.html`); self-host instead?
3. JS bundle is about 946 KB (inline CI SVG art plus recharts); code-split per route later.
4. Onboarding: in-person setup visit or phone-only connect as the lead message (product-facts section 5).
