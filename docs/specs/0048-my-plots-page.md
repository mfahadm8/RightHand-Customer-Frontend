# 0048 My plots: one link with all of a Gold dealer's live plots

Status: approved by Fahad 2026-12-12 (marketing plan recommendations 2, 3, 4 and 6; "implement and roll out everything"). Backend spec 0048 writes the file this page reads.

## Problem

A dealer sends a buyer 20 pictures, one plot at a time. Gold promises "Poora stock ek link mein" (all your plots, one link). Plot pages also say "Plot page made with RightHand" on Gold links, and nothing under the then-and-now slider says the picture is not a file check.

## User stories

- A buyer opens `righthand.pk/d/<handle>/` from the dealer's WhatsApp and sees his live plots: block, size, features and when each was last confirmed. He taps one to ask on WhatsApp, with that listing's code in the message.
- A buyer on one of that dealer's plot links taps "See all my plots" to reach the same page.

## Data: `/d/<handle>/stock.json` (static, written by the backend)

```json
{ "v": 1, "business": {"name", "phone", "phone_display", "logo_url", "whatsapp_url"},
  "society": "Faisal Hills", "updated": "2026-12-12",
  "plots": [{ "code": "L12", "block": "C Block", "size": "10 marla", "deal": "sale",
              "features": ["corner"], "confirmed": "2026-12-10", "wa": "https://wa.me/...?text=...L12" }] }
```

No plot number, no price, no tenant ID. When Gold ends, the backend deletes the file and the page says "not found".

## Acceptance criteria

1. `/d/:handle` loads `/d/<handle>/stock.json`. A malformed handle never reaches the network. A 403 or 404 shows "not found".
2. The dealer bar (name, tap-to-call) is pinned on top. The page heading is "<name> ke plots" with the plot count. Each card shows block, size, features and "Confirmed <date>".
3. A card not confirmed in the last 30 days is greyed and says so. The phone works this out from the date.
4. Each card is a link to its `wa` URL, which must start with `https://wa.me/` and carry the card's code. Any other card is dropped.
5. No plot number or price appears on the page.
6. A plot page whose snapshot has `my_plots: true` shows a "See all my plots" link to `/d/<handle>/`.
7. A Gold plot page (`mark: "paid"`) has the footer "Map by righthand.pk" and no "made with RightHand" pitch. Other pages keep the pitch.
8. Under the then-and-now slider: "Not a file or ownership check." ("Yeh file ya malkiyat ki tasdeeq nahi.")
9. Page open and WhatsApp taps are tracked like plot pages (`page_open`, `whatsapp_tap`) with the card's code.

## Out of scope

Filters by size or block, a "More from this dealer" strip on plot pages, and photos per card.
