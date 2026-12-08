# 0021 Dealer plot link (buyer page)

Backend side and the full story: backend `docs/specs/0021-dealer-plot-link.md`.

**Route:** `/p/:code/:handle` reads `/p/<code>/<handle>/plot.json`, a static snapshot the backend writes when a dealer shares a plot. No API call, no login.

**Layout (Fahad approved the mockups, 2026-12-08):**
1. Pinned dark bar: dealer logo or initials, name, number in large green digits (tap to call).
2. "Plot C-114", street, block and society; fact chips.
3. Possession with date and source, a stale warning after 30 days, the disclaimer.
4. Then and now satellite compare (oldest Wayback release vs today's Esri imagery) with the plot outline and the dealer's name and number stamped in the corner. A year strip changes the left side.
5. Exact pin or plan centre note, straight-line distances, "Only Faisal Hills is on the map today" with the coming-soon societies.
6. Footer: "Plot page made with RightHand", the dealer sign-up link (`VITE_DEALER_SIGNUP_URL`), language switch.
7. Bottom bar on every screen: WhatsApp (primary) and Directions.

**Weight:** the page is its own lazy chunk (about 4 kB gzipped). Satellite tiles load lazily: about 6 at zoom 19 per side of the compare, 1 to 2 per strip thumbnail.

**Paused links (backend spec 0022):** when the dealer hasn't paid or may no longer share, `plot.json` has `business: null` and `paused: true`. The page keeps the plot, possession, imagery and footer, shows a grey bar ("This plot page is paused. Ask the dealer who sent it for a fresh link.") and drops the dealer bar, the corner stamp, WhatsApp and Directions. A link the dealer stopped sharing is gone (not found).

**Not live until:** the public site is deployed. Esri imagery stays on while Fahad asks Esri about commercial use (2026-12-08).
