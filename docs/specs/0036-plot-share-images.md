# 0036 Plot share images (WhatsApp Status and Facebook)

Status: approved by Fahad 2026-12-10 ("go on and wrap this", "finish it"), built, not switched on. The source of truth is the backend copy; this copy covers make mode (`src/pages/plot/make/`). Source: Fahad, 2026-12-10, with a screenshot of the Faisal Hills Executive Block plan and a finger on one plot. Mockups: project files `plot-share-images/v3-clean/` (the 10 benchmark chats on real plan data). Journeys: the "Plot links and share images: dealer journeys" doc. Builds on spec 0021 (dealer plot link), 0022 (billing, paused links), 0034 (public society map tiles) and 0035 (24-hour sheet link).

## Problem

A dealer can share a plot link, but Facebook posts and WhatsApp Status need a picture. Today dealers crop the society plan by hand, draw a finger on it and type the price on top.

## User stories

- As a dealer, from my plot link I tap **Pictures** and get pictures of my plot on the society plan, sized for WhatsApp Status, a Facebook post and a square, and share them straight to WhatsApp or Facebook from my phone.
- As a dealer working from my 24-hour sheet link on WhatsApp, I tap **Pictures** on a row that names a plot and get the same pictures with that row's demand.
- As a paying dealer, my pictures carry my name and number and nothing about RightHand. As a founding dealer (free), they also say "Founding dealer on righthand.pk".

## Design

**One object, one page.** The plot link snapshot (`p/<code>/<handle>/plot.json`, spec 0021) is the only source. The plot page gets a make mode, `…/p/<code>/<handle>/#make`. The pictures are drawn in the buyer page's browser (canvas), from the snapshot and the society's public map tiles (spec 0034). No server renders anything, nothing is stored, nothing costs money at idle.

**What a picture shows** (the clean map Fahad chose: "the map should be a map"):

- the society plan, white streets between plots in the plan's colours, plot numbers, amenities as labelled blocks (MASJID, PARK, SCHOOL, MARKET), turned so the plot's long side runs up the screen, with a north arrow;
- the plot filled red with a black arrow pointing at it;
- a caption at the foot: society and block; plot number, size and corner; distances to the nearest masjid, park and school **by road** (worked out on the phone over the plan's streets, see below); the demand; the dealer's name and number; the RightHand line by `mark`.
- sizes: Status 1080×1920 (nothing in the top 250 px or bottom 340 px, which WhatsApp covers), feed 1080×1350, square 1080×1080.

**Demand comes only from the listing.** It is never stored in the public snapshot (spec 0021 keeps prices off it). The sheet link passes the listing's demand in the URL fragment (`#make&d=<PKR>`), which never reaches a server; only a live listing still inside its price window passes one. With no demand the picture has no demand line; the portal map's Pictures link has no listing, so it carries none. The demand line says the month it was made ("Demand PKR 85 lakh · Dec 2026"), since a picture lives on after the price changes. The page has no field to type a demand. Known risk, for Fahad to confirm: anyone can type `#make&d=…` on a dealer's public page and get a picture with a made-up demand; nothing is stored or sent, and they could edit any picture anyway.

**`mark` (new snapshot field):**

| mark | when | RightHand line |
| --- | --- | --- |
| `paid` | the billing that covers the business (its own or its office's) has a recorded payment (an invoice) and is not paused | none |
| `founding` | a dealer on free links (no recorded payment) | "Founding dealer on righthand.pk" |
| `free` | the link is paused (no dealer) | "Map by RightHand righthand.pk", no dealer and no demand. A paused link has no map today, so make mode says pictures are not available; the mark is there for the public map journey later |

A payment rewrites the business's links (spec 0022 `sync`), so the mark changes at once.

**Distances by road.** The phone draws the plots within 1 km of the plot on a grid (2.5 m a cell); streets are the empty cells within 22 m of a plot, and the society's street network is the biggest connected stretch of them. A shortest walk (Dijkstra) along it runs from the street cells near the plot to the street cell nearest each amenity (its point sits in the middle of its own ground, at most 200 m from a street; that last gap is added in a straight line). When no street path is found the line is left out, never shown as a straight line. On the 10 benchmark chats it takes about 0.3 to 0.7 s on a laptop.

**Journeys built now.** (1) Portal map: after **Make my plot link**, a **Pictures** link opens the link with `#make`. (2) Sheet link (spec 0035): live rows that name a plot get a **Pictures** button: `POST /sheet/listings/{listing_id}/plot-link` makes or refreshes the plot link for the link's business, then the page opens with `#make&d=<demand>`. Later, not built: `share` on the RightHand control number (0319, spec 0007), and "Put my name on it" on the public map.

## API

- `plot.json` gains `mark`: `paid`, `founding` or `free`.
- `SheetListing` gains `plot_code` (read only; a link still cannot set it).
- `POST /sheet/listings/{listing_id}/plot-link` (sheet-link auth): 200 `{url}`; 404 `listing_not_found` (not this business's, not live, or no plot); 404 `plot_not_found` (not a numbered plot of a published plan); 409 `no_number` / `not_paid` / `not_active` / `no_public_site` as spec 0021.

## Acceptance criteria

1. A shared snapshot of a business with no recorded payment has `mark: founding`; after a payment is recorded it is `paid`; a paused link is `free`.
2. A sheet-link row shows its `plot_code`; a link still cannot set one.
3. A sheet link makes the plot link only for its own business's live listing with a numbered plot (another business's or a gone listing: 404).
4. `#make` on a plot page shows the three pictures and a **Share** (Web Share with files) or **Save** (download) button. The code for it loads only in make mode.
5. A picture never shows a demand the URL did not carry, never a RightHand line on `paid`, always the line on `founding` and `free`, and nothing in the Status safe zones.
6. A distance is shown only when a street path exists, and says "by road".
7. Every picture carries a QR code (bottom right, 240 px, white with its quiet zone) that opens this plot's page with `s=qr` and the page's valid `r` (backend spec 0051), so a scan counts as "QR code" on Buyers. Made on the society map page, it opens that page with `?plot=<code>`. (Fahad, 2026-12-17, decision card "This plot's page".)

## Out of scope

Templates beyond the one clean design; editing text on the pictures; satellite imagery on pictures (Esri terms not settled); the WhatsApp `share` command; storing pictures; any server rendering.
