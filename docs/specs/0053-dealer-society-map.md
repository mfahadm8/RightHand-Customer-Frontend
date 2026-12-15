# 0053 Dealer-branded society map (buyer page)

Status: approved by Fahad 2026-12-14. The full spec, with the backend stock-file contract and the portal link, is backend `docs/specs/0053-dealer-society-map.md`. This file is the buyer-page half.

## Behaviour
- `/<society>/<handle>` (on map.righthand.pk) is the public society map (spec 0050) plus the dealer layer read from `/d/<handle>/stock.json` (spec 0049). A missing file, one without `map: true`, or one with no card whose `society` is this map's society leaves the plain public map (no dealer layer, no events).
- Only cards whose `society` is this map's society are used. A card with `plot` is found through the search files (as `?plot=`) and gets a gold pin "<size> · <demand in lakh/crore>", or "<size> · call for price" when `demand` is absent, its `demand_until` (end of the price window, ISO UTC) has passed, or the card is not confirmed in 30 days.
- One stamp per official block outline (`map.json` `outlines`), at its centre: business name, number, WhatsApp mark, "+N" for that block's cards without a pin. Cards whose block matches no outline count in the dealer bar's "+N more" chip. Where marks would cover each other, later ones shrink (pin to a dot, stamp to its WhatsApp disc); both stay 44 px tap targets.
- A stamp opens the block's cards and "WhatsApp about <block>"; a pin opens its card with the location bar (spec 0051); the chip lists the unmatched cards.
- The map opens fitted to the block outlines, unless the link names a plot.
- Dealer bar: name and number, WhatsApp ("Hi, I'm interested in plots in <society>"), Save picture, "+N more".
- Save picture (`#picture`): 1080×1350 and 1080×1920 (Status safe band as spec 0036), drawn on the phone from the plan tiles, never satellite imagery, with a QR code to `https://map.righthand.pk/<society>/<handle>?s=qr` (plus the page's `r`). The QR library loads only then.
- Events (spec 0051) with `d`: `open`; `plot` with `p2` on a pin; `wa` on any WhatsApp tap; `share` with a child code from "Share this map".

## Acceptance criteria
1. A stamp per block and a pin per plotted card; without a stock file, the plain map (component and e2e tests).
2. Both picture sizes with stamps, pins, number and a QR that decodes to the dealer map with `s=qr`; the QR library is a separate chunk loaded on Save picture.
3. Works at 360 px with 44 px targets; events reach `/e.gif` with `d`.

## Out of scope
Satellite imagery in pictures; several dealers on one map; moving stamps by hand; prices for non-Gold dealers.
