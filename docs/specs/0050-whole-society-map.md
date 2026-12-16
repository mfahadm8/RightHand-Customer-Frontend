# 0050 The whole society map for anyone

Status: asked for by Fahad 2026-12-12 ("where I can see the complete map"; "live within 15 minutes").

## Behaviour
- `map.righthand.pk/<society>` opens the same full-screen map a plot link opens, centred on the society's plot tiles, with no plot of its own: satellite, block outlines, landmarks, plots drawn tile by tile, numbers when zoomed in.
- Tapping a plot shows its number and a Directions button. Zoom buttons are shown.
- An unknown or unsafe society name shows "This society map is not available."
- Data: the existing static `/m/<society>/map.json` and its tiles. No backend change, no cost at idle.

## Acceptance criteria
1. `centreOf` gives the middle of the plot tiles, else of the landmarks, else null (unit tests).
2. In a browser on a 390 px phone: the map loads, a tapped plot shows its number and Directions; `/nope` shows the not-available message.
3. On society and shared plot maps, block names use white lettering with a midnight navy outline over imagery. With coloured plots drawn, the colours reverse. Turning plot opacity down to zero or zooming back to the outline restores white lettering. Names remain at 90% opacity and allow taps through to plots. No changes to pins, boundaries or data.
