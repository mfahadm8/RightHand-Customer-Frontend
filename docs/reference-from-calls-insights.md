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
- The Calls Insight logos and favicon: they carry the Calls Insight name. A Varcaz Dealers logo is still needed.

## 2026-12-01, listing page (branch `feat/listing-page`, spec 0015)

Nothing new copied. Used as is from the existing copy: `StatusChip`, the card pattern from `DESIGN_CONTEXT.md` (neutral-50 page, white `rounded-xl shadow-sm` cards, neutral-50 nested cards), and the typography utilities (`h3`-`h6`, `body-sm`, `body-xs`).

The WhatsApp link, retry button and tour link reuse the class list of the shared `Button` ("primary"/"secondary", size "lg") on plain `<a>`/`<button>` elements, because the shared `Button` renders a `motion.button` and pulls framer-motion (about 50 KB gzipped) into the buyer page. The shared component itself is unchanged.

Fix round (same branch): `src/pages/listing/components/AvailabilityChip.tsx` uses `StatusChip` unchanged for "Sold" (`error`) and "Ask to confirm availability" (`warning`). For "Available" it repeats the `StatusChip` markup and classes with two token swaps: dot `secondary-700` and text `neutral-800` on the existing `status-green-10` tint, because the shared `success` variant (`secondary-500` text on a 20% tint) is about 1.8:1 contrast. The shared `StatusChip` is unchanged. Nothing new copied from Calls Insight.
