# 0015 Public listing page (frontend)

Status: built, awaiting validation (qa-validator, ux-mobile-reviewer, security-reviewer).
Backend half: `GET /public/listings/{slug}` in the backend repo, built in parallel against the same shape.

**Problem.** The WhatsApp agent and dealers share listing links. Today a link has nowhere to land: buyers on a cheap Android over patchy 3G need to see the key facts, whether the property is still available and how fresh the price is, and then message the dealer with one tap.

**User story.** As a buyer who tapped a listing link in WhatsApp, I see what the property is, where it is, what it costs (or that the price is on request) and when that was last confirmed, I can flip through the photos, and one button opens WhatsApp to the dealer with a message that names the listing code.

## How it works

- **Route:** `/l/:slug`, no login. Matched before the catch-all.
- **Data:** `GET {VITE_API_BASE_URL}/public/listings/{slug}`, client-side fetch, no server in the page path. The response type lives in one file, `src/api/publicListing.ts`, and is checked at runtime before rendering (until the OpenAPI client is generated).
- **Strings:** `src/i18n/` (English and Roman Urdu). `?lang=ur-Latn` or the in-page switch picks Roman Urdu. The page root carries `lang` and `dir`, and layout uses logical (start/end) spacing so an Urdu (RTL) locale can be added without layout changes.
- **Tracking:** `src/tracking/track.ts`, a typed no-op interface for `page_open` and `whatsapp_tap`, tagged by listing code and link source (`?src=`). No third-party trackers.
- **Tour slot:** a "Tour" link slot that renders nothing when no tour is given. The 360 tour (spec 0002, separate branch) is not merged here.

## Acceptance criteria

1. `/l/<slug>` fetches `/public/listings/<slug>` from `VITE_API_BASE_URL` and shows, first on the page: property type, size, block/area, price, and "Last confirmed <date>".
2. When `price` is null the page shows "Price on request" and no amount. When `max_pkr` is set the page shows a range.
3. When `last_confirmed_at` is null the page says the price is not confirmed yet; it never shows a confirmation date it does not have.
4. When `status` is `gone` the page shows a clear "Sold / no longer available" state, hides the price and does not call the property available.
5. Photos render lazily (`loading="lazy"`, first one eager) with the API's alt text; no photos shows nothing broken.
6. The dealer card shows the dealer's name and logo (from the API; initial letter when no logo).
7. One primary WhatsApp button opens `https://wa.me/<dealer digits>?text=<prefilled text>`; the text always contains the listing code.
8. Loading, not found (404 or bad slug), error (with Try again) and offline (with Try again) states, never a blank screen.
9. Every user-facing string exists in English and Roman Urdu translation files with the same keys.
10. `page_open` fires once per listing view and `whatsapp_tap` fires on tap, through the no-op tracker.
11. 360 px wide first, touch targets at least 44 px, JavaScript before the tour under 150 KB gzipped.

## Out of scope

- The 360 tour itself (spec 0002), link-preview HTML files (backend publish step), dealer's listings page, an Urdu (Arabic script) translation, a real analytics sink, the generated OpenAPI client.

## Assumptions

- The env key is the existing `VITE_API_BASE_URL` (already in `.env.example`); the task text called it `VITE_API_BASE`. One key, not two.
- The backend decides freshness: an expired or stale listing comes back as `status: "gone"` (or with `price: null`). The frontend does not invent its own staleness threshold.
- `dealer.whatsapp` is the dealer's public business number in international format; the page keeps only digits for `wa.me`. It is the dealer's published contact, not buyer data.
- If `whatsapp_text` does not already contain the code, the page appends `(<code>)` so the agent always gets the context.
- A gone listing keeps the WhatsApp button (buyers can ask about similar properties) but drops the price.
- The response has no tour field yet, so the tour slot stays hidden until the API adds one.
- Default language is English; Roman Urdu by `?lang=ur-Latn` or the switch. Roman Urdu is written left to right.

## Criteria mapped to tests

| # | Test |
| --- | --- |
| 1 | `ListingPage.test.tsx` "shows loading, then key facts…"; `publicListing.test.ts` "calls /public/listings/<slug>…" |
| 2 | `format.test.ts` "shows price on request…", "shows a range…"; `ListingPage.test.tsx` "hides the amount…" |
| 3 | `ListingPage.test.tsx` "never shows a confirmation date…"; `format.test.ts` "freshness date" |
| 4 | `ListingPage.test.tsx` "shows the sold state…" |
| 5 | `ListingPage.test.tsx` "renders photos lazily with alt text…" |
| 6 | `ListingPage.test.tsx` "renders photos… the dealer card", "shows the dealer logo…" |
| 7 | `format.test.ts` "wa.me link"; `ListingPage.test.tsx` "opens wa.me with… the listing code" |
| 8 | `ListingPage.test.tsx` loading, not found, error with Try again, offline; `publicListing.test.ts` bad slug, 404, 500, network, bad body |
| 9 | `strings.test.ts` |
| 10 | `ListingPage.test.tsx` "opens wa.me… and tracks the tap" |
| 11 | Manual: Playwright at 360 px (targets 44 and 48 px tall, no horizontal scroll), build output for JS size |
