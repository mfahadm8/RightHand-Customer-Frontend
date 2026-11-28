# Copied from Calls Insight

The design system is copied from the Calls Insight frontend (`calls-insights`, a Varcaz product) unchanged, so both products share one look. Log every copy here.

## 2026-11-26, design system (branch `feat/legal-pages`)

Copied byte for byte:

- `tailwind.config.js`, `postcss.config.js`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`
- `src/index.css`, `src/App.css`
- `src/components/shared/`: every component that does not depend on Calls Insight app code (AnimatedAdvisorOrb, AudioPlayer, Badge, BottomSlider, Button, Checkbox, ConfirmModal, DatePicker, DateRangePicker, Divider, DraftNavigationBlocker, Dropdown, EmptyState, ErrorBoundary, FileUpload, file-upload, Funnel, Hero, Input, InsightVisual, MetricCard, Modal, MultiSelect, OnboardingStepper, PageHero, PageWorkEnvelope, PriorityStar, ProgressSteps, QueueStatusMark, RadarChart, RadioButton, ScoreGauge, ScrollToTop, SecureInput, SideSlider, SpeedoMeter, StatusChip, Table, TablePagination, TextArea, VideoEmbed, WorkspaceTabs, charts/, shared.scss and their helper files)
- `src/contexts/PageChromeContext.tsx`, `src/contexts/page-chrome/` (needed by Hero and PageHero)
- `src/utils/cn.ts`, `src/utils/videoHelpers.ts`, `src/types/insightVisual.ts`
- `src/assets/bg.png`, `src/assets/AI advisor.svg`
- `DESIGN_CONTEXT.md` as `docs/design/DESIGN_CONTEXT.md`

Changed on the way in:

- `src/contexts/index.ts`: keeps only the page chrome exports. The rest pulls in Calls Insight's global app state and demo data.
- `src/components/shared/Footer.tsx`: links point to `/terms`, `/privacy` and the contact email; the line reads "Powered by RightHand, a service run by Varcaz" (legal entity from `LEGAL_ENTITY`).

Not copied:

- `NavBar` and `navbar/`, `GlobalSearch`, `SourceLinkedEpisodes`, `EntityLinks`, `StickyFilterShell`, `AccountabilitySlider`, `CaseInvestigation`, `call-upload`: they depend on Calls Insight's auth, API services or demo data.
- The Calls Insight logos and favicon: they carry the Calls Insight name. The favicon is the RightHand gradient mark (`public/favicon.svg`, supplied 2026-11-27).

## 2026-11-29, public website v2 shell (branch `feat/website`)

Source: `H:\Products\CallsInsights-Frontend-Public` (read only). Copied:

- CSS, verbatim and split at rule boundaries into files under 300 lines, original order (`src/styles/ci/`): `home/HomePage.css` → `home/`, `home/HomeMotion.css` → `motion/`, `shared/Header.css` → `header/`, `security/Security.css` → `inner/`, `about/AboutSection.css` → `about/`, `CallsInsightHeroAnimation.css` lines 1-61 and its 900/480px hero layout blocks → `hero/`. Tokens and resets from `src/index.css` → `base/` (resets scoped to `.ci-site` with `:where()`).
- Changed on the way in: asset URLs repointed to `src/assets/ci/`; `.subscribe-bg` dropped (unused, 1.2 MB image); `*:focus { outline: none }` scoped to the cost chart; Univers wordmark font not copied (licence unknown).
- Components ported with markup and classes unchanged, content moved to props (`src/components/ci/`): `shared/Header` (+ the dark `security/components/Header` variant), `shared/Footer`, `shared/CardCTA`, `shared/useScrollReveal` (verbatim), `home/components/{Hero, PeaceOfMind, UnlockInsights (+TypewriterText), Pricing (steps), TransformOrganization, ShowMeProof, CtaTrial, FAQ, Partner, PortraitBarsVisual}`, `shared/Hero`, `security/components/{Hero, DigitalFootprint, Threatscape, CTAActivate, CTAFinal}`, `about/About`.
- Port fixes: Threatscape chart height in CSS (window read during render broke prerender), global blur handler dropped; FAQ rows are buttons with aria-expanded and keep answers in the DOM; steps are buttons; `font-bold` → `font-[700]`, `rounded-lg` → `rounded-[8px]`, `md:border-l-6` → `md:border-l-[6px]` (Tailwind 3 and the RightHand config).
- Removed: CI logos and wordmark (RightHand logo SVGs instead), "Log In", the secondary "View Interactive Demo" button, the CI brand layer inside `proof-animated.svg`, the About logo orbit (it sat over the CI logo in the CI photo).
- Assets (`src/assets/ci/`): generic CI icons and SVG art, plus CI photos as placeholders pending Fahad's decision (`image-5`, `image-9`, `image-10`, `outcome-woman-foreground`, `partner-woman-foreground`, `guidance-person-foreground-v2`).
