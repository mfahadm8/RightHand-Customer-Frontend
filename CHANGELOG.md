# Changelog

## Unreleased

- Dealer society map `/map/<society>/<handle>` (spec 0053, Gold): the public map with the dealer's number stamped on every block, a gold pin with size and demand (or "call for price") on each listed plot, the block's listings on a tap, and Save picture (feed and Status sizes, QR code to the dealer map). Without the dealer's stock file, or with no listing in that society, it is the plain map. A demand disappears once its price window ends (`demand_until`), even on a page opened before. The page loads under 150 KB of JavaScript before any tap (Roman Urdu strings now load only when asked for).
- Block boundaries on the society map are amber, apart from the white plot lines, and each block's name sits faint inside its boundary, like a watermark, in the middle of the part on screen and sized to it (Fahad, 2026-12-14).
- Anchors (backend spec 0051): Nearby on the plot page and the map sheet lists the plot's block anchors, then the society's, by name, then the nearest amenities, at most six; anchors are named red pins on the society map.
- Society map draws only the tiles on screen, clears plot numbers while zooming and loads lighter photos (zoom 17), so it stays smooth on weak signal (spec 0047, in the admin frontend repo).
- Public listing page `/l/<slug>`: key facts with "last confirmed" date, sold state, photo gallery, dealer card, WhatsApp button with the listing code, English and Roman Urdu (spec 0015).
