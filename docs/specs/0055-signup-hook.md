# 0055 Dealer sign-up hook (buyer pages)

The source of truth is the backend copy (`docs/specs/0055-signup-hook.md`). Approved by Fahad on 15 Dec 2026.

This repo:
- Plot sheet on the society map: one plain row, "Dealer? Add this plot to your stock, free" (Roman Urdu: "Dealer hain? Yeh plot muft apne stock mein daalein"), after "Share picture". Free already has the stock sheet. No new filled button; buyer buttons unchanged.
- Share pictures opened from the map (`#make`): an outlined row under the pictures, "Put your name and number on these pictures with Gold", with "Dealers only · Sign up in 1 minute". Not shown on a dealer's own link page. The name stays Gold only (Fahad, 15 Dec).
- Both open `<VITE_DEALER_SIGNIN_URL>/signup?next=/map?plot=<code>`.

Acceptance: the row's link (unit test), the URL (unit test), screenshots in the PR.
