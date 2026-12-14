# 0053 All societies on one map, Share, Dealer sign in

Status: Q&A with Fahad 2026-12-14 (cards: "Map of all societies", "Dealers, to the dealer portal", "Named pin; coming-soon greyed" plus "each society should have their outline", "Societies, then plots inside").

## Behaviour
- `link.righthand.pk/map` shows every society on one satellite map: its edge from its plan (where traced) and a named pin at its centre. Live societies open `/map/<society>`; draft ones are greyed "Coming soon". The search box finds a society by name or city.
- `/map/<society>` and plot links open that society directly, as before. Its header has a back arrow to all societies.
- Both headers carry "Dealer sign in", opening the dealer portal (`VITE_DEALER_SIGNIN_URL`, default admin.righthand.pk). Buyers never sign in.
- The plot sheet has Share next to Directions: the plot's own link (spec 0052 preview) through the phone's share sheet, else WhatsApp web. The address always names the plot on screen.
- Block chips use the plan's names (map.json `blocks[].name`, e.g. NORTH is Prime Block).
- Data: the existing `/m/societies.json` catalog, now with each scheme's `outline` (backend). No new endpoint, nothing at idle.

## Acceptance criteria
1. The catalog reader drops unsafe ids and decodes outlines; society search matches name or city, live first (unit tests).
2. On a 390 px phone: `/map` shows edges and pins, search lists societies, a live one opens its map, the back arrow returns, Dealer sign in links to the portal.

## Out of scope
Buyer accounts; searching plots across every society at once; a Gold dealer's public listings on the map (Gold plan thread).
