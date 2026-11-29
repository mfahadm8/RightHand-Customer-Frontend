# 0002 Listing virtual tour

Status: in review. Validators: qa-validator (fixed: start room opened the viewer without a tap), ux-mobile-reviewer (fixed: no loading message, network errors shown as a bad link; room buttons now follow the floor).

**Problem.** Dealers can now make a free 360 tour of a property with their Insta360: an overview image (Sweet Home 3D render or floor plan) with a pin per room, each room a 360 photo or video, and doors that lead to the next room. The tour exists only as a standalone folder with its own link. Buyers reach a property through the listing link sent on WhatsApp, so the tour has to open from that link.

**User story.** A buyer taps a listing link on WhatsApp, opens the tour on a cheap Android phone, sees the floor plan with the rooms marked, taps a room, looks around in 360, and walks to the next room through a door.

## How it works

- **Route:** `/l/<code>/tour`. `<code>` is the listing code. No login.
- **Data:** static files, the same `tour.json` format the tour kit already writes (floors, rooms, pins, door links, start views), in `<VITE_TOURS_BASE_URL>/tours/<code>/`. Every image and video path in `tour.json` is relative to that folder. No API and no Lambda, so it costs nothing when nobody looks.
- **Viewer:** Photo Sphere Viewer 5.15.1 (MIT) with the Markers and Video plugins, the same build the kit uses. It is in its own chunk and downloads only when the buyer opens a room.
- **Authoring stays in the kit.** Dealers (or we) prepare tours with the kit's `tools/prepare.py` and its Place pins editor, then upload the folder. This page only shows tours.

## Acceptance criteria

1. `/l/<code>/tour` renders with no login, always opens on the plan (`start` only picks the floor), and fetches only `tours/<code>/tour.json` and the overview image before the buyer taps a room.
2. The JavaScript loaded before the buyer opens a room stays under 150 KB gzipped. The viewer chunk loads on the first room tap.
3. The overview shows each room's pin and name, positioned from `tour.json`, plus a row of room buttons. With two or more floors a floor switcher appears.
4. Tapping a pin or a room button opens that room. Door markers open the linked room, facing away from the door the buyer came through. Links can cross floors.
5. A room with both a photo and a video shows a photo/video switch. Video starts muted.
6. A room with a `photo_preview` (a small 360 image, about 200 KB) shows it first and swaps to the full photo once that has loaded, so 3G buyers see the room quickly. Back returns to the overview, on that room's floor.
7. If WebGL is not available or the viewer fails to load, the room shows its photo as a flat image (and video as a plain player), so the buyer still sees the room.
8. A listing code that is not 1 to 32 letters, digits or hyphens, or a missing or broken `tour.json`, shows a clear "This tour isn't available" message, never a blank screen. A network failure shows "No connection" with a Try again button instead. While a room loads, "Loading room…" shows over it.
9. Usable at 360 px wide; every control is at least 44 px; strings live in `src/content/tour/`.
10. `/l/<code>/tour` is matched before the catch-all route.
11. Unit tests cover parsing and checking `tour.json`, the code check, and the facing rule.

## Scope check (lean-council)

Taken: drop the round previews on leader lines and the `/tour/<room>` deep link for now; add the small preview image (AC 6); add `VITE_TOURS_BASE_URL` to `.env.example`; record the switch from the Virtual Tour plugin to Markers in `docs/decisions.md`; measure the entry bundle.
Not taken: cutting 360 video and floors. Video is part of Fahad's ask (a pin opens the room's 360 photo or video) and loads only when the buyer switches to it; floors cost a few lines because the parser already handles them.
Blocker outside this repo: the CloudFront SPA fallback for `/l/*` and a `tours/` path must ship before links go out. Without them the link returns 403.

## Out of scope

- The listing page itself (price, last confirmed date, dealer branding, WhatsApp button). The tour route is built so that page can link to it, and the WhatsApp button will carry the listing code when that page lands.
- Round room previews on leader lines and a deep link to one room (the kit has both; add when the listing page lands).
- Uploading tours from the admin panel, and generating `tour.json` from listing data.
- CloudFront changes (SPA fallback for `/l/*` and a `tours/` path). No `infra/` change in this PR.
- View tracking events (page open, tour opened, room viewed).
- Roman Urdu strings (the strings file is ready for them).

## Data access

None. Static files only.
