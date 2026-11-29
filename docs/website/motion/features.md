# Features hero motion storyboard

Component: `src/components/ci/hero-animation/FeaturesHeroAnimation.tsx` (+ `.css`). Slot: `/features` light hero panel (`PageHeroSection` visual).

Technique: the Calls Insight home hero (`CallsInsightHeroAnimation`). One 24 s CSS clock shared by every element (`--rhfh-delay`, `--rhfh-play`), `steps(1,end)` gates for stacked states (unread count), short ease ramps for pops, `cqw` sizing on a 422/634 stage, the CI green capsule (#CFE4BA) behind a white card, status pill in CI dark (#232323). No JS timers, no framer-motion. SSR safe.

Story in one line: the dealer's own WhatsApp Business inbox has unread buyer chats; they are handled one by one, each the way RightHand really handles it, and the saved contact is left for him.

## Cast (mock text, Illustrative tag on the stage)

| Row | Buyer line (before) | After | Label | Fact (product-facts.md) |
|---|---|---|---|---|
| Usman, 2 unread | Bahria Town 5 marla plot hai? | Ji, kis precinct mein chahiye? | replied | 2.1 waits the 6-minute delay, one question at a time |
| Sana, 1 unread | #12 abhi bhi 1.5 cr hai? | Demand PKR 1.5 crore, aaj 10:42 confirm hui, token se pehle tak. | confirmed | 2.3 one-tap ask, 2.2 demand with time |
| Ali, 3 unread | Final kya hai? Thora kam karo | Tariq sahab khud yahan jawab denge. | handed to you | 2.10 bargaining goes to the dealer with a card |
| Bilal, 1 unread | Gulberg 1 kanal rent pe chahiye | Ji, kab tak shift karna hai? | replied | 2.1 |
| Kashif bhai, 1 unread | Kal milte hain office pe | (unchanged) | saved contact | 2.1 saved contacts are his for good |

Overlays (RightHand's own number to the dealer):
- Ask: "Buyer waiting: #12 DHA 6, 10 marla still PKR 1.5 crore?" [Haan] [Rate badla] [Bik gaya]
- Handoff card: "Ali (…4521): DHA 6, 1 kanal, ~1.6 cr cash, Sat visit." [Main sambhalta hoon] [Bot continue]

## Timeline (24 s loop)

| Time | Frame | Status pill |
|---|---|---|
| 0.0-1.2 s | Card rises in (blur to sharp, slight overshoot), capsule settles. Header "8 unread". | 8 buyer chats waiting |
| 2.0 s | Usman row tints green. | Waiting your 6 minutes first |
| 4.0 s | Usman badge shrinks out, "replied" pops, preview swaps to the reply. Count 6. | Replied: one question at a time |
| 5.6 s | Sana row tints. | Asking you: #12 still PKR 1.5 crore? |
| 6.0 s | Ask card slides up from below. | |
| 8.0 s | [Haan] is tapped (press, turns green). | You tapped Haan. Demand sent with its time |
| 9.0 s | Sana badge out, "confirmed" pops, preview shows the demand line. Count 5. Ask card leaves (9.6 s). | |
| 11.4 s | Ali row tints. | Bargaining goes to you, with a short card |
| 12.6 s | Ali badge (3) out, "handed to you" (red) pops, preview shows the buyer line. Count 2. | |
| 12.8-16.4 s | Handoff card slides up and holds, then leaves. | |
| 16.8 s | Bilal row tints. | Replied after your 6 minutes |
| 17.8 s | Bilal badge out, "replied" pops. Count 1 (Kashif bhai). | |
| 18.6-23.0 s | Resolved frame: four handled, saved contact untouched. | Saved contacts stay yours |
| 23.0-23.6 s | Card fades up and out; all states reset at 23.6 s while hidden. | |

## Still frames

- `seek` prop: `<FeaturesHeroAnimation seek={t} />` freezes at second `t` (useful frames: 1.5 start, 7.5 ask, 14 handoff, 21 resolved).
- Reduced motion: the root carries `ci-motion-own`; the CSS forces the clock to 21 s, paused, which is the resolved frame.

## Checks done

- 1440 px and 360 px: no horizontal overflow, text fits (long Sana reply ellipsizes in the row).
- Frames at 7.5 s, 14 s and 21 s reviewed in the dev server.
