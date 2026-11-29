# Motion storyboard: How it works hero (JourneyStepsAnimation)

Component: `src/components/ci/hero-animation/JourneyStepsAnimation.tsx`, styles in `JourneyStepsAnimation.css` (layout, timing hooks, reduced motion) and `JourneyStepsAnimation.motion.css` (keyframes).
Slot: `/how-it-works` dark hero, right column (`DarkHeroSection` `visual`).
Technique: port of the Calls Insight hero (`CallsInsightHeroAnimation`): one pure-CSS loop, scene gates, blur-pop entrances with a small overshoot (`cubic-bezier(.16,.9,.22,1.12)`), clip-path typewriter on message text, container-query sizing. Motion rules from `MOTION-SPEC.md`: entrances in 0.5-0.9 s, fast acceleration, short blur, settle on the final position.

## Layout

- Dark card (`#1c1d21`, 32px radius) holding a **6-step track** and a light **screen** (`#f6f6f6`, 24px radius) where each step plays its scene.
- Slot 480px wide or more: horizontal track (6 columns, rail behind the dots). Under 480px (phones): vertical track (rail on the left, labels to the right), screen below.
- All sizes are design pixels times `--u` (`100cqw / 560` horizontal, `100cqw / 300` vertical), so it scales with the slot.
- Track states: dim dot (outline, number), lit dot (green fill, dark number, white label), current dot (green ring with a soft pulse). The green rail fills one segment per step.

## Timeline (48 s loop)

Each element starts at `calc(--rhjs-delay + --rhjs-o)`; `--rhjs-o` is its global start second. Percentages in the keyframes are seconds / 48.

| Time | Step lit | Scene (all tagged "Illustrative") | Rule chip |
|---|---|---|---|
| 0-7 s | 1 Buyer asks | Your number, new buyer. Buyer bubble types in (2:14 pm): "Assalam o alaikum. DHA 6 mein 10 marla plot hai? Kitne ka hai?" | You get 6 minutes to reply first |
| 7-14 s | 2 Reply in your style | Faded buyer line, then the reply types in (2:20 pm): "Ji zaroor. 10 marla DHA 6 ki demand confirm karke yahin batata hoon. Cash ya instalments?" | No reply from you in 6 minutes, so it answered in your tone |
| 14-21 s | 3 One tap from you | RightHand's number, card to your phone: "Buyer waiting: #12 DHA 6, 10 marla still PKR 1.5 crore?" [Haan] [Rate badla] [Bik gaya]. A coral tap ripple lands on Haan at 16.8 s; Haan turns green. | First tap wins. Your munshi's tap counts too |
| 21-28 s | 4 Confirmed demand | Reply types in (2:21 pm): "Demand PKR 1.5 crore hai, aaj 2:21 pm confirm hui, token se pehle tak. Visit kis din karna chahenge?" Badge pops: "Confirmed 2:21 pm". | Quotes only what you confirmed in the last 2 days |
| 28-35 s | 5 Handoff card | Buyer: "Final kya hai? Thora kam karo." Reply: "Imran will reply here personally. Imran khud yahan jawab denge." Dark handoff card: "Ali (…4521): DHA 6, 10 marla, ~1.5 cr cash, Sat visit." [Main sambhalta hoon] [Bot continue] | (none, the card is the message) |
| 35-48 s | 6 Morning hot list | Next morning, you type "hot" (9:40 am). Hot list card, rows pop in one by one: #12 DHA 6, 10 marla, 1.5 crore, 4 asks, confirmed yesterday; #15 Bahria Town, 5 marla, 95 lac, 3 asks, confirmed yesterday; #7 DHA 9 Town, 1 kanal, 3.2 crore, 2 asks, confirmed 4 days ago (coral, going stale). [Sab theek] [Badlo] | Type hot any time. Automatic morning card: coming soon |
| 42-48 s | all six lit | Hold on the hot list; no current ring. 45.6-47.7 s: "Next buyer · the loop starts again" chip with spinner at the top of the screen. | |
| 48 s | reset | Rail and dots fade back to dim in 0.4 s; scene 1 fades in. | |

Inside a scene: the gate fades the scene in over 0.4 s and out over 0.4 s; cards and bubbles blur-pop 0.5 s after the scene opens; message text types in over 1.7 s starting 0.3 s after its bubble; rule chips land about 2 s after the main element.

## Honesty notes (product-facts.md section 2)

- Daytime example on purpose: it shows the built rule "replies only when he hasn't", with the default 6-minute wait (2.1).
- Step 3 wording matches the one-tap ask (2.3). Step 4 quotes a demand with its confirm time and "token se pehle tak", never "final" (2.2).
- Step 5 uses the exact handoff line and card format (2.10). Bargaining ("final", "kam karo") is a built trigger.
- Step 6: the hot list arrives when the dealer types `hot`; the automatic 09:30 push is not built, so the chip says "coming soon" (2.5, section 3).
- No performance figures, no customer counts. "…4521" is a masked placeholder, not a phone number.

## States

- **Play**: starts on load (hero is in view), loops forever.
- **`seek` prop**: `--rhjs-delay: -(seek % 48)s`, paused. Same frame in SSR and on the client.
- **Reduced motion**: root carries `ci-motion-own`; `@media (prefers-reduced-motion: reduce)` freezes the loop at 44.5 s: all six steps lit, hot list on screen, no loop chip.
- **Accessibility**: the stage is `role="img"` with one aria-label telling the whole story; all scene content is `aria-hidden`; a visually hidden figcaption repeats it in short form.

## Checked

- 1440px: horizontal track, 560 x 447 px card next to the hero copy; frames at 4, 11.5, 19, 26, 33.5, 44.5 and 46.5 s.
- 360px and 375px: vertical track, about 295px wide, no horizontal page scroll; the hot list scene (tallest) fits.
