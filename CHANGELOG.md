# Changelog

## Changed (one share link, backend spec 0067, 2026-12-19)

- A Gold dealer's shared plot link opens the map at `/<society>?plot=<code>&by=<handle>`. The map reads that link's `plot.json` and shows the dealer's bar (logo, name, tap to call) with a WhatsApp button that goes through the link's tap page. Free and paused links, a missing file or a bad handle show the plain map. The bar is its own chunk.

## Changed (share pictures like the master plan, backend spec 0066, 2026-12-19)

- Status, feed and square pictures read like the plan: white ground, white streets with a thin edge, traced amenity areas filled in their colour under the plots, plot numbers at least 22 px (turned along a narrow plot), and the plot's own number in white on the red plot.
- Names are small tags, written once per name within 60 m and only when their point is inside the picture (never pulled in from outside). Commercial areas are the plan's blue.

## Changed (share pictures, 2026-12-16)

- Share pictures are drawn from our own plan with no satellite (backend spec 0059). They show the map grey background, roads once traced, every plot and number, block lines and names, and amenities and anchors with their names. Any amenity kind gets drawn.

## Unreleased

### Changed (Share needs sign-in, backend spec 0062, 2026-12-18)
- The plot sheet's Share opens the dealer portal's sign-in (one-tap Google) and lands on the plot with the dealer's own link made; no anonymous share from the map. The "Dealer? Get buyers" button and its sweep are gone.
- After 5 plot searches (counted on the phone in localStorage, nothing sent), the map offers "Dealer? Continue with Google to share plots".

### Changed (dealer button, 2026-12-18)
- The plot sheet's dealer button reads "Dealer? Get buyers for this plot, free" (Roman Urdu: "Is plot ke buyers paayein, muft"), is tinted, has a light sweeping left to right every 2.8 s (off with reduced motion) and presses in on tap. CSS only, no JS added.

### Added (QR on plot pictures, 2026-12-17)
- Every single-plot share picture (Status, Facebook post, square) carries a QR code at the foot's right. It opens this plot's page with `s=qr` and the link's buyer code `r`, so scans count as "QR code" on the dealer's Buyers page (Fahad chose "this plot's page"). Made on the society map, it opens the map on that plot. If the QR library can't load, the pictures still come, without it. The QR drawing is shared with the society map pictures.

### Added (street lines, 2026-12-17)
- The society map draws the plan's streets (backend spec 0062): light grey bands under the plots, as wide as the street at the current zoom (at least 2 px), with the street's name along it from zoom 18. The streets file and its drawing code (`streets.ts`, 975 B gzip) load only once the map reaches plot zoom. Share pictures draw the same streets. On the map path before any tap: MapCanvas +174 B, map index reader -13 B gzip (about +0.16 KB).

### Changed (dealer row wording, 2026-12-17)
- The plot sheet's dealer row reads "Dealer? Save this plot to your stock, free" (Roman Urdu: "Yeh plot muft apne stock mein save karein"), since the plot is now saved at once (backend spec 0061).

### Added (possession area by outline, 2026-12-17)
- The society map draws possession areas the admin drew as an outline (backend spec 0060), such as the Faisal Hills Block B "Future planning" village: a shape tinted by possession with its name and status ("Not in possession"), in English and Roman Urdu. About 0.3 KB gzip more on the map path (MapCanvas +210 B, core strings +49 B, map index reader +19 B).

### Changed (plot sheet, 2026-12-17)
- The map's plot sheet has four equal buttons in one row: Directions (filled), Share (send the link or share the picture), Amenities (nearest places as tiles with their distance) and Then and now. "See how far" and the dealer button stay below.
- The handle drags: the sheet follows the finger; down folds it to the title and buttons, down again closes the plot, up opens it. The map key steps aside while a plot is open.
- "See how far this plot is from you" no longer vanishes when the phone says no (iPhone with Safari location off): it says how to turn it on, and a timeout offers to try again.

### Changed (satellite photo, 2026-12-17)
- Plot pages and the public maps show Google's 2026 satellite photo for "now" (Esri Wayback stays for "then"), with Google's credit; Esri, through our ArcGIS key, takes over if Google fails or its 3,000 tiles a day cap is reached.
- Every Esri tile request uses our ArcGIS key when it is set (the society maps used the keyless endpoint).

### Changed (plot sheet buttons, 2026-12-16)
- The map's plot sheet ranks its buttons: Directions is the one filled button, Share is outlined beside it, and the two dealer links are now one quiet tonal button at the bottom, "Dealer? Add this plot to your listings, free". It opens sign-up, which sends a signed-in dealer straight on, so new and existing dealers both land on the portal's new-listing form filled with the plot. The plot title no longer wraps. `VITE_PORTAL_URL` is no longer used.

### Added (sign-in nudge, spec 0055, 2026-12-15)
- After the 5th set of share pictures made on the public map, the make page asks dealers to sign in free. Counted on the phone only (localStorage); no server, no IP.

- Sign-up hook (backend spec 0055): the map's plot sheet has "Dealer? Add this plot to your stock, free" and its share pictures have "Put your name and number on these pictures with Gold"; both open the portal's sign-up and come back to the same plot (Fahad, 2026-12-15).
- Public pins (spec 0054): Gold dealers' public listings from `m/<society>/listings.json` show as gold pins on `map.righthand.pk/<society>`; the plot sheet has "Dealer? Add to my listings" to the portal's prefilled form when `VITE_PORTAL_URL` is set.
- Dealer society map `map.righthand.pk/<society>/<handle>` (spec 0053, Gold): the public map with the dealer's number stamped on every block, a gold pin with size and demand (or "call for price") on each listed plot, the block's listings on a tap, and Save picture (feed and Status sizes, QR code to the dealer map on map.righthand.pk). Without the dealer's stock file, or with no listing in that society, it is the plain map. A demand disappears once its price window ends (`demand_until`), even on a page opened before. The page loads under 150 KB of JavaScript before any tap (Roman Urdu strings now load only when asked for).
- Block boundaries on the society map are amber, apart from the white plot lines, and each block's name sits faint inside its boundary, like a watermark, in the middle of the part on screen and sized to it (Fahad, 2026-12-14).
- Anchors (backend spec 0051): Nearby on the plot page and the map sheet lists the plot's block anchors, then the society's, by name, then the nearest amenities, at most six; anchors are named red pins on the society map.
- Society map draws only the tiles on screen, clears plot numbers while zooming and loads lighter photos (zoom 17), so it stays smooth on weak signal (spec 0047, in the admin frontend repo).
- Public listing page `/l/<slug>`: key facts with "last confirmed" date, sold state, photo gallery, dealer card, WhatsApp button with the listing code, English and Roman Urdu (spec 0015).
