# Decisions

Newest first. Open questions live in the planning doc's Interview section until answered.

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-08 | Dealer plot links `/p/:code/:handle` (spec 0020) render from a static `plot.json` next to the page and show the dealer's number up front, unlike spec 0015 listing pages | Fahad approved the viral redesign; static files cost nothing at idle |
| 2026-11-29 | Virtual tours: Sweet Home 3D (or a plain plan) for the overview, Photo Sphere Viewer with the Markers and Video plugins for rooms, one static `tour.json` per listing made with the tour kit; not the Virtual Tour or Map plugins, no paid tour tools | Fahad's choice; the overview with room pins is the main view, the kit's editor already writes `tour.json`, and the Map plugin needs GPS coordinates |
| 2026-11-27 | Product renamed "Varcaz Dealers" → "RightHand" on the public site: legal page eyebrows and body text, page titles and meta description, footer ("Powered by RightHand, a service run by Varcaz"), favicon (RightHand gradient mark) and 180 px apple-touch icon. The legal entity stays "Varcaz" (`LEGAL_ENTITY`, "RightHand is a service run by Varcaz"); "Last updated 27 November 2026" already current. Repo and package names (`varcaz-dealers-customer-frontend`), AWS resource names, SSM paths and stack names are unchanged | Owner: "the name of the platform is RightHand"; renaming infrastructure brings no user benefit |
| 2026-12-01 | **Open, for Fahad:** "key facts in under 2 s on Slow 3G" is not met. Measured 3.4 s (was 3.9 s), see spec 0015 "Performance". Recommendation: option B (inline early paint of the backend's ready-made `status_label`, `price.display` and date from the prefetched JSON, then React takes over). Not built, not to be merged as a known miss | About 104 KB of gzipped JS and CSS needs about 2.1 s at 400 kbit/s before any round trip, so a page drawn by React cannot meet 2 s on that profile. Closing the gap is an architecture or vendor choice (early paint, Preact, dropping react-router) |
| 2026-12-01 | Listing page starts the API request from an inline script in `index.html` (`scripts/listing-prefetch.js`, injected by a Vite plugin with the JSON-escaped `VITE_API_BASE_URL`), shows an inline CSS skeleton inside `#root`, and lazy-loads the legal routes | The request runs while the bundle downloads (about 0.5 s saved on Slow 3G); no blank screen; less JS on the listing path. No dependency |
| 2026-12-01 | "Available" chip: StatusChip markup with `neutral-800` text and a `secondary-700` dot on the `status-green-10` tint, in `AvailabilityChip.tsx`. Shared `StatusChip` unchanged; "Sold" and "Ask to confirm" use its `error` and `warning` variants | The shared `success` variant is about 1.8:1 contrast; dark text on the tint is about 14:1 |
| 2026-12-01 | The page shows availability from the backend's `availability` (available, unconfirmed, gone) and only ever weakens it: no readable confirmation date means "Ask to confirm availability", and an amount shows only when available | Freshness is a trust rule; the backend owns the freshness window (`fresh_days`), the page never overstates it |
| 2026-12-01 | WhatsApp link: number from the backend's `whatsapp.url`, text from `whatsapp.text`; `#<code>` appended only when that token is missing (matched on a boundary, so `#1` is not found in `#12`). No link when `whatsapp` is null or not a `https://wa.me/<digits>` URL | Backend-built link with the agent's `#<code>` token; plain substring checks gave the wrong listing for short numeric codes |
| 2026-12-01 | Public listing contract = the backend's OpenAPI `PublicListing` (`GET /public/listings/{slug}`, spec 0015 backend half), snapshot in `docs/openapi/public.json`, real bodies in `src/test/contract/`, checked by `publicListing.contract.test.ts`. Supersedes the frontend's own draft shape | CLAUDE.md: the backend's OpenAPI is the contract; the two halves had drifted and every real listing showed an error |
| 2026-12-01 | Listing page strings: a tiny in-repo translator (`src/i18n/`, English and Roman Urdu, `?lang=ur-Latn`), no i18n library | Two languages and about 35 strings; keeps JavaScript under the 3G budget |
| 2026-12-01 | Listing API type hand-written in `src/api/publicListing.ts` with a runtime check, until the OpenAPI client is generated (shape now mirrors the backend OpenAPI, see above) | Backend built in parallel; one file to adjust; a bad response never renders wrong facts |
| 2026-12-01 | Listing page uses the Calls Insight Button classes on plain `<a>`/`<button>` instead of the shared `Button` component | The shared Button pulls framer-motion (about 50 KB gzipped, measured) into the page |
| 2026-12-01 | Listing page reads `VITE_API_BASE_URL` (existing key), not a new `VITE_API_BASE` | One key for one value |
| 2026-12-01 | Test tooling: Vitest, Testing Library and jsdom as dev dependencies only | Component tests for page states; nothing ships to buyers |
| 2026-11-26 | UI design system: copied verbatim from Calls Insight (Varcaz product); no new components | Fahad's instruction; one Varcaz look |
| 2026-11-26 | AWS access through the local CLI profile `callsinsight`; external signups done by Fahad in the browser, guided by the agent | Credentials stay with Fahad |
| 2026-11-26 | Admin app state: TanStack Query for server data, Zustand for UI state, no Redux | Less code; caching built in |
| 2026-11-26 | Bot persona: the dealer's assistant, admits it is automated when asked | Honest and in the dealer's voice |
| 2026-11-26 | Customer frontend: client-side rendered SPA on S3 + CloudFront; link previews from static per-listing HTML files written at publish time | Zero cost at zero usage; 360 viewer is browser-only |
| 2026-11-26 | LLM: Amazon Bedrock with Claude only | Pay per token, stays in the AWS account |
| 2026-11-26 | WhatsApp: direct Meta Cloud API as a Tech Provider, Embedded Signup with coexistence; no paid provider | No platform fee; cost grows only with messages |
| 2026-11-26 | Auth: Cognito for the admin app; no buyer login | Buyers come from shared links |
| 2026-11-26 | We own the BOD code and may reuse it | Fahad confirmed |
| 2026-11-26 | Serverless only, scale to zero: FastAPI on Lambda via an adapter behind API Gateway; no ECS | Zero cost when idle |
| 2026-11-26 | DynamoDB on-demand is the source of truth; every item type designed by `dynamodb-modeler` | Serverless and pay-per-use |
| 2026-11-26 | No response streaming; the bot shows WhatsApp's typing indicator while it works | Fahad's choice; WhatsApp sends whole messages anyway |
| 2026-11-26 | Independent validation agents and a two-track workflow (decisions, features) | Make sure everything works as expected |
| 2026-11-26 | Start from scratch on a clean `foundation` branch; copy from the old BOD code on `main` only what a planned feature needs | Avoids carrying unused BOD modules and data |
| 2026-11-26 | Fresh git history: Varcaz history starts with no BOD commits | Old history holds BOD clients, account IDs and PRs |
| 2026-11-26 | AWS: one account `893685201076` for dev and prod, region `ap-southeast-2` | Fahad's choice |
