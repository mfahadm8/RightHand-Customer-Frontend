# 0055 Dealer sign-up hook (buyer pages)

The source of truth is the backend copy (`docs/specs/0055-signup-hook.md`). Approved by Fahad on 15 Dec 2026.

This repo:
- Plot sheet on the society map: one plain row, "Dealer? Share this plot with your name" (Roman Urdu: "Dealer hain? Yeh plot apne naam se share karein"), after "Share picture". No new filled button; buyer buttons unchanged.
- Share pictures opened from the map (`#make`): an outlined row under the pictures, "Put your name and number on these pictures", with "Dealers only · Free sign-up · 1 minute". Not shown on a dealer's own link page.
- Both open `<VITE_DEALER_SIGNIN_URL>/signup?next=/map?plot=<code>`.
- Make mode names `business ?? picture` (a Free dealer approved by RightHand); `picture` never shows on the plot page.

Acceptance: the row's link (unit test), the URL (unit test), the caption from `picture` (unit test), screenshots in the PR.
