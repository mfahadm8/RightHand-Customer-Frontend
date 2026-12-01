# 0015 Public listing page (frontend)

Status: fix round 1 done, awaiting re-validation (qa-validator, ux-mobile-reviewer, security-reviewer). Not to be merged while the 2 s decision below is open.
Backend half: `GET /public/listings/{slug}`, backend spec `docs/specs/0015-public-listing-page.md` (branch `feat/public-listing`, commit `4beb577`). Its OpenAPI schema `PublicListing` is the contract (snapshot: `docs/openapi/public.json`).

**Problem.** The WhatsApp agent and dealers share listing links. Today a link has nowhere to land: buyers on a cheap Android over patchy 3G need to see the key facts, whether the property is still available and how fresh the price is, and then message the dealer with one tap.

**User story.** As a buyer who tapped a listing link in WhatsApp, I see what the property is, where it is, what it costs (or that the price is on request) and when that was last confirmed, I can flip through the photos, and one button opens WhatsApp to the dealer with a message that names the listing code.

## How it works

- **Route:** `/l/:slug`, no login. Matched before the catch-all.
- **Data:** `GET {VITE_API_BASE_URL}/public/listings/{slug}`, client-side fetch, no server in the page path. Types in `src/api/publicListing.ts` mirror the backend's OpenAPI `PublicListing`; `src/api/publicListingParse.ts` checks the body at runtime (until the OpenAPI client is generated). `src/api/publicListing.contract.test.ts` runs that check on real backend bodies (`src/test/contract/`) and compares the keys with the OpenAPI snapshot.
- **Fields used:** `title`, `property_type`, `deal_type`, `size`, `block_phase`, `area`, `availability`, `price` (`demand_pkr`, `max_pkr`), `price_note`, `last_confirmed_at`, `photos` (URLs), `business` (`name`, `logo_url`), `whatsapp` (`url`, `text`), `code`. `status_label` and `price.display` are English only and are not shown; the page uses its own translated strings.
- **Early request:** an inline script in `index.html` (`scripts/listing-prefetch.js`) starts the API request on `/l/<slug>` while the bundle downloads; `src/api/prefetch.ts` hands it to the page once. `#root` holds an inline CSS skeleton until React mounts. The legal routes are lazy-loaded chunks.
- **Strings:** `src/i18n/` (English and Roman Urdu). `?lang=ur-Latn` or the in-page switch picks Roman Urdu. The page root carries `lang` and `dir`, and layout uses logical (start/end) spacing so an Urdu (RTL) locale can be added without layout changes.
- **Tracking:** `src/tracking/track.ts`, a typed no-op interface for `page_open` and `whatsapp_tap`, tagged by listing code and link source (`?src=`). No third-party trackers.
- **Tour slot:** a "Tour" link slot that renders nothing when no tour is given. The 360 tour (spec 0002, separate branch) is not merged here.

## Acceptance criteria

1. `/l/<slug>` fetches `/public/listings/<slug>` from `VITE_API_BASE_URL` and shows, first on the page: availability, property type, deal type, size, block/phase and area, price, and "Last confirmed <date>".
2. With no `price`, the page shows no amount: "Price on request" when `price_note` is `on_request`, otherwise "Price to be confirmed". When `max_pkr` is above the demand the page shows a range.
3. When `last_confirmed_at` is missing or unreadable the page says "Not confirmed yet"; it never shows a date it does not have.
4. The availability chip follows the backend's `availability` and never says more. `available` means "Available". `unconfirmed` means "Ask to confirm availability" with no amount. `gone` means a clear "Sold / no longer available" state with the price hidden. A listing without a readable confirmation date is never called available, and an amount is shown only when the listing is available.
5. Photos (URLs) render lazily (`loading="lazy"`, first one eager) with alt text "<title>, Photo n of m". Non-http(s) URLs are dropped. No photos shows no gallery and nothing broken.
6. The dealer card shows the business name and logo from the API (an initial letter when there is no logo).
7. One primary WhatsApp button opens `https://wa.me/<digits>?text=<text>`, with the number taken from the backend's `whatsapp.url` and the text from `whatsapp.text`. The text always carries `#<code>`, matched as a token, so `#1` is not found inside `#12`. There is no button when `whatsapp` is null or is not a wa.me link.
8. Loading, not found (404 or bad slug), error (with Try again) and offline (with Try again) states, never a blank screen. Before the app loads, a skeleton is shown.
9. Every user-facing string exists in English and Roman Urdu translation files with the same keys.
10. `page_open` fires once per listing view, also across re-renders such as a language switch. `whatsapp_tap` fires on tap, through the no-op tracker.
11. 360 px wide first, touch targets at least 44 px, JavaScript before the tour under 150 KB gzipped.
12. The parser accepts real backend bodies (fresh, unconfirmed, gone) and reads exactly the keys of the OpenAPI `PublicListing` schema.

## Performance (rule: key facts in under 2 s on a cheap Android over 3G)

Measured with Playwright and Chrome at 360 px: 400 ms latency, 400 kbit/s, 4x CPU slowdown, cache off. Files and the mock API were served gzipped from one local server, so the API call is throttled too, with 150 ms of server time. Median of 3 runs.

| Build | Key facts visible |
| --- | --- |
| Before this fix round (`4cfd0f2`) | 3937 ms |
| This round, early request removed | 3949 ms |
| This round | 3435 ms |

The skeleton is visible at 1.5 s, where before the screen was blank. JS on the listing path is 91,895 B gzipped (was 95,612 B); CSS is 11,846 B. **The 2 s target is not met and cannot be met by any page drawn by React on this profile:** about 104 KB of JS and CSS needs about 2.1 s to transfer before any round trip. Options for Fahad, recorded as an open decision in `docs/decisions.md`:

- **A.** Accept about 3.4 s on Slow 3G with the skeleton, and record an ADR.
- **B. (recommended)** An inline early paint draws title, availability, price and date from the prefetched JSON into the skeleton, then React takes over. Estimated about 1.6 s. It adds a second small render path, and its labels need the two languages inlined.
- **C.** Preact (with `preact/compat`) for the buyer app instead of React. This is a vendor change.
- **D.** Drop react-router from the buyer path.

## Out of scope

- The 360 tour itself (spec 0002), link-preview HTML files (backend publish step), dealer's listings page, an Urdu (Arabic script) translation, a real analytics sink, the generated OpenAPI client.

## Assumptions

- The env key is the existing `VITE_API_BASE_URL` (already in `.env.example`); the task text called it `VITE_API_BASE`. One key, not two.
- The backend decides freshness. Its spec 0015 (Design, "Status"; acceptance criteria 3 and 4) and `domain/public_listing.py` `public_state` say that a live listing older than the tenant's `fresh_days` comes back as `availability: "unconfirmed"` with `price: null` and is "never called available". A gone listing comes back as `gone`. The frontend does not invent its own threshold. It only ever weakens the claim: a missing or unreadable date makes it unconfirmed.
- `expires_at` is not in the public contract. The backend applies freshness through `fresh_days`. Whether a listing past `expires_at` is also reported as `unconfirmed` or `gone` is for the backend team to confirm in its spec (open issue). The page shows whatever `availability` says.
- `last_confirmed_at` is always a date in the contract. The page tolerates null and treats it as not confirmed.
- `business.whatsapp_number` is never shown. Only the digits in `whatsapp.url` are used, for the link.
- The backend's English `status_label`, `price.display` and `whatsapp.text` are taken as given. Labels and price on the page come from our translation files. The WhatsApp text stays English, as the backend writes it, so the agent's `#<code>` match keeps working.
- A gone listing keeps the WhatsApp button (buyers can ask about similar properties) but drops the price.
- The response has no tour field yet, so the tour slot stays hidden until the API adds one.
- Default language is English; Roman Urdu by `?lang=ur-Latn` or the switch. Roman Urdu is written left to right.
- The inline prefetch script needs inline scripts to be allowed. No CSP is set today; a future CSP must allow its hash.

## Criteria mapped to tests

| # | Test |
| --- | --- |
| 1 | `ListingPage.test.tsx` "shows loading, then key facts…", "renders a real backend body…"; `ListingPage.trust.test.tsx` "puts the key facts first…"; `publicListing.test.ts` "calls /public/listings/<slug>…" |
| 2 | `format.test.ts` "shows price on request…", "says the price is to be confirmed…", "shows a range…"; `ListingPage.test.tsx` "hides the amount…" |
| 3 | `ListingPage.trust.test.tsx` "does not say Available when the confirmation date is missing…"; `format.test.ts` "freshness date", "is never available without a readable confirmation date" |
| 4 | `ListingPage.trust.test.tsx` "shows 'Ask to confirm availability'…", "does not say Available…", "says so in Roman Urdu too", "shows the sold state…"; `format.test.ts` "availability shown", "never shows an amount for a listing that is not available…" |
| 5 | `ListingPage.trust.test.tsx` "renders photos lazily…", "shows nothing broken when there are no photos" |
| 6 | `ListingPage.trust.test.tsx` "shows the business logo… or its initial…" |
| 7 | `format.test.ts` "listing code token", "wa.me link"; `ListingPage.trust.test.tsx` "opens wa.me with the business number and the #code…", "shows no WhatsApp button…" |
| 8 | `ListingPage.test.tsx` loading, not found, error with Try again, offline; `publicListing.test.ts` bad slug, 404, 500, network, bad body, prefetched request; skeleton: screenshot under Slow 3G at 1.5 s |
| 9 | `strings.test.ts` |
| 10 | `ListingPage.trust.test.tsx` "opens wa.me… tracks the tap", "fires page_open once across re-renders…" |
| 11 | Playwright at 360 px (manual script, see the PR): WhatsApp button 48 px, language switch 44 px, `scrollWidth` 360 (no sideways scroll). Build output for JS size |
| 12 | `publicListing.contract.test.ts` |
