# Changelog

## Unreleased

- Sign-up hook (backend spec 0055): the map's plot sheet has "Dealer? Share this plot with your name" and its share pictures have "Put your name and number on these pictures"; both open the portal's sign-up and come back to the same plot. Share pictures name a Free dealer from the link's `picture` once RightHand approves him (Fahad, 2026-12-15).
- Block boundaries on the society map are amber, apart from the white plot lines, and each block's name sits faint inside its boundary, like a watermark, in the middle of the part on screen and sized to it (Fahad, 2026-12-14).
- Anchors (backend spec 0051): Nearby on the plot page and the map sheet lists the plot's block anchors, then the society's, by name, then the nearest amenities, at most six; anchors are named red pins on the society map.
- Society map draws only the tiles on screen, clears plot numbers while zooming and loads lighter photos (zoom 17), so it stays smooth on weak signal (spec 0047, in the admin frontend repo).
- Public listing page `/l/<slug>`: key facts with "last confirmed" date, sold state, photo gallery, dealer card, WhatsApp button with the listing code, English and Roman Urdu (spec 0015).
