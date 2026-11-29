// Generates rhj-timeline-<n>.css: the master-clock keyframes for RightHandHeroAnimation.
// Same technique as Calls Insight's hero (CallsInsightHeroAnimation.css): one master loop, every animated
// node has its own "-life" keyframe whose percentages place it on the clock, no JS timers.
// Edit the TIMELINE below (seconds), then run:  node src/components/ci/hero-animation/rhj/timeline.mjs
// Storyboard and frame table: docs/website/motion/hero.md

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const DURATION = 44; // seconds; about 35 chars/s typing and 6-8 s holds per card (CI hero pace)
const END = 42.6; // loop-out: cards and later bubbles leave here; phone, night chip and the first buyer bubble stay
// Seek contract (RightHandHeroAnimation.tsx): pages pass seek on a 64 scale, t = seek * 44 / 64. The six beats are
// fully composed at seek 4, 12, 20, 28, 44, 52 = t 2.75, 8.25, 13.75, 19.25, 30.25, 35.75 s.

// CI easing: fast acceleration, a small overshoot, a short settle (cubic-bezier(.16,.9,.22,1.14)).
const POP_EASE = "cubic-bezier(.16,.9,.22,1.14)";
const GROW_EASE = "cubic-bezier(.2,.8,.2,1)";
/** Typing speed for card copy (CI popup typewriter reads at roughly 30-40 chars/s). */
const CPS = 35;

const pct = (t) => `${+((Math.min(DURATION, Math.max(0, t)) / DURATION) * 100).toFixed(3)}%`;

/** frames: [seconds, css, easing?][] -> keyframes body with equal neighbours merged ("a%,b% { ... }"). */
function keyframes(name, frames) {
  const rows = [];
  for (const [t, css, ease] of frames) {
    const p = pct(t);
    const last = rows[rows.length - 1];
    if (last && last.p.at(-1) === p) { last.css = css; last.ease = ease; continue; }
    if (last && last.css === css && !last.ease && !ease) { last.p.push(p); continue; }
    rows.push({ p: [p], css, ease });
  }
  const body = rows
    .map((r) => {
      const sel = r.p.length > 2 ? `${r.p[0]},${r.p.at(-1)}` : r.p.join(",");
      return `  ${sel} { ${r.css}${r.ease ? ` animation-timing-function:${r.ease};` : ""} }`;
    })
    .join("\n");
  return `@keyframes rhj-${name}-life {\n${body}\n}`;
}

const FROM = {
  up: ["translateY(3.4cqw) scale(.93)", "translateY(-.4cqw) scale(1.032)", "translateY(.15cqw) scale(.994)"],
  left: ["translateX(-3.4cqw) scale(.94)", "translateX(.3cqw) scale(1.028)", "translateX(-.15cqw) scale(.994)"],
  right: ["translateX(3.4cqw) scale(.94)", "translateX(-.3cqw) scale(1.028)", "translateX(.15cqw) scale(.994)"],
};

/** CI popup arrival: offset -> overshoot -> settle in ~0.4 s; soft exit at b. Transform and opacity only. */
const pop = (a, b = END, dir = "up") => {
  const [t0, over, settle] = FROM[dir];
  const hidden = `opacity:0; transform:${t0};`;
  const shown = "opacity:1; transform:none;";
  const gone = "opacity:0; transform:translateY(-1cqw);";
  return [
    [0, hidden], [a, hidden, POP_EASE],
    [a + 0.26, `opacity:1; transform:${over};`],
    [a + 0.33, `transform:${settle};`],
    [a + 0.42, shown], [b, shown],
    [b + 0.3, gone], [DURATION, gone],
  ];
};

/** CI clip-path typewriter (cih3-popup-copy-type) for card copy: one pre-broken line, steps(chars), at CPS. */
const type = (a, chars, b = END + 0.3) => {
  const dur = chars / CPS;
  const hid = "opacity:0; clip-path:inset(0 100% 0 0);";
  const show = "opacity:1; clip-path:inset(0);";
  return [
    [0, hid], [a, hid], [a + 0.01, "opacity:1; clip-path:inset(0 100% 0 0);", `steps(${chars},end)`],
    [a + dur, show], [b, show], [b + 0.01, hid], [DURATION, hid],
  ];
};

/** Chat row makes room (bottom-anchored thread, so older bubbles scroll up). */
const grow = (a, h, b = END + 0.3, out = 0.3) => {
  const closed = "max-height:0; margin-top:0;";
  const open = `max-height:${h}cqw; margin-top:1.5cqw;`;
  return [[0, closed], [a, closed, GROW_EASE], [a + 0.3, open], [b, open, GROW_EASE], [b + out, closed], [DURATION, closed]];
};

/** One tap: the button sinks, fills, settles. */
const press = (a, b = END + 0.3) => {
  const up = "background-color:var(--rhj-btn-bg); color:var(--rhj-btn-fg); transform:none;";
  return [
    [0, up], [a, up],
    [a + 0.07, "background-color:var(--rhj-btn-on); color:#fff; transform:scale(.9);"],
    [a + 0.22, "background-color:var(--rhj-btn-on); color:#fff; transform:none;"],
    [b, "background-color:var(--rhj-btn-on); color:#fff; transform:none;"],
    [b + 0.01, up], [DURATION, up],
  ];
};

const ripple = (a) => [
  [0, "opacity:0; transform:scale(.2);"], [a, "opacity:0; transform:scale(.2);"],
  [a + 0.03, "opacity:.9; transform:scale(.35);"],
  [a + 0.6, "opacity:0; transform:scale(2.4);"], [DURATION, "opacity:0; transform:scale(2.4);"],
];

// The phone never leaves (the loop wraps on the seeded first message, no blink). It steps back slightly while a
// card is in focus; its contents dim by opacity only (no filters: they repaint the whole thread every frame).
const PHONE_ON = "transform:none;";
const PHONE_DIM = "transform:scale(.97);";
const PHONE_FAR = "transform:scale(.95);";
const IN_ON = "opacity:1;";
const IN_DIM = "opacity:.5;"; // MOTION-SPEC focus beats: the chat steps back to about 40-50% under a card
const IN_FAR = "opacity:.4;";

/** Focus windows (seconds) when a card sits over the phone: [in, out], and when the morning starts. */
const ASK = [9.4, 17.0];
const HAND = [27.4, 33.4];
const HOT = 33.7;
/** The dealer taps Haan. */
const TAP = 12.3;

const focus = (on, dim, far) => [
  [0, on], [ASK[0] - 0.1, on, GROW_EASE], [ASK[0] + 0.25, dim], [ASK[1], dim, GROW_EASE], [ASK[1] + 0.3, on],
  [HAND[0] - 0.1, on, GROW_EASE], [HAND[0] + 0.25, dim], [HAND[1], dim, GROW_EASE], [HOT, far],
  [END, far, GROW_EASE], [END + 0.4, on], [DURATION, on],
];

/** The whole story in seconds. Keys become .rhj-k-<key> and @keyframes rhj-<key>-life.
 *  Chat bubbles arrive whole (as WhatsApp shows them, after the typing dots); card copy types at CPS.
 *  The first buyer bubble (m1) is seeded at t = 0 and never leaves, so no frame shows an empty phone. */
export const TIMELINE = {
  // Backdrop and phone
  capsule: [
    [0, "transform:translateY(.6cqw) scale(.99);", "ease-in-out"],
    [DURATION / 2, "transform:translateY(-.5cqw) scale(1.01);", "ease-in-out"],
    [DURATION, "transform:translateY(.6cqw) scale(.99);"],
  ],
  phone: focus(PHONE_ON, PHONE_DIM, PHONE_FAR),
  "phone-in": focus(IN_ON, IN_DIM, IN_FAR),

  // Clock chips: 11:40 pm (also on across the wrap), then the next morning
  night: [
    [0, "opacity:1; transform:none;"], [HOT - 0.3, "opacity:1; transform:none;"],
    [HOT, "opacity:0; transform:translateY(-1cqw);"], [END + 0.1, "opacity:0; transform:translateX(-3.4cqw);", POP_EASE],
    [END + 0.5, "opacity:1; transform:none;"], [DURATION, "opacity:1; transform:none;"],
  ],
  day: pop(HOT, END, "left"),
  // The time inside the night chip moves with the story: 11:40 (buyer asks), 11:42 (Haan tapped), 11:44 (visit ask).
  t40: [
    [0, "opacity:1;"], [TAP - 0.15, "opacity:1;"], [TAP, "opacity:0;"],
    [END + 0.1, "opacity:0;"], [END + 0.5, "opacity:1;"], [DURATION, "opacity:1;"],
  ],
  t42: [[0, "opacity:0;"], [TAP - 0.15, "opacity:0;"], [TAP, "opacity:1;"], [22.0, "opacity:1;"], [22.15, "opacity:0;"], [DURATION, "opacity:0;"]],
  t44: [[0, "opacity:0;"], [22.0, "opacity:0;"], [22.15, "opacity:1;"], [END, "opacity:1;"], [END + 0.1, "opacity:0;"], [DURATION, "opacity:0;"]],

  // 1. Buyer at 11:40 pm: m1 is static (seeded) in the component.

  // 2. RightHand typing, then it introduces itself and gives the holding line
  "m2-row": grow(3.6, 12, 5.3, 0.2),
  m2: pop(3.6, 5.15, "right"),
  "m3-row": grow(5.35, 30),
  m3: pop(5.35, END, "right"),

  // 3. One-tap ask to the dealer's phones, Haan tapped (on screen 9.4-17.0 s)
  ask: pop(ASK[0], ASK[1], "right"),
  "ask-l0": type(9.5, 26, ASK[1] + 0.3),
  "ask-l1": type(9.75, 25, ASK[1] + 0.3),
  "ask-l2": type(10.5, 29, ASK[1] + 0.3),
  "ask-b1": pop(11.4, ASK[1], "up"),
  "ask-b2": pop(11.5, ASK[1], "up"),
  "ask-b3": pop(11.6, ASK[1], "up"),
  "ask-rip": ripple(TAP),
  "ask-press": press(TAP + 0.02, ASK[1] + 0.3),
  "ask-foot": type(12.65, 34, ASK[1] + 0.3),

  // 4. Buyer gets the confirmed demand, then asks for a visit and the owner
  "m4-row": grow(17.2, 30),
  m4: pop(17.2, END, "right"),
  proof: pop(17.9, 21.8, "up"),
  "m5-row": grow(22.0, 30),
  m5: pop(22.0, END, "left"),

  // 5. Handoff: the buyer gets the exact handoff line, the dealer gets the card and takes the chat
  "m6-row": grow(24.8, 30),
  m6: pop(24.8, END, "right"),
  hand: pop(HAND[0], HAND[1], "up"),
  "hand-k": pop(27.55, HAND[1], "left"),
  "hand-l1": type(27.75, 30, HAND[1] + 0.3),
  "hand-l2": type(28.65, 27, HAND[1] + 0.3),
  "hand-b1": pop(29.4, HAND[1], "up"),
  "hand-b2": pop(29.5, HAND[1], "up"),
  "hand-rip": ripple(30.0),
  "hand-press": press(30.02, HAND[1] + 0.3),

  // 6. Next morning: he types hot, the hot list shows what buyers asked for
  me: pop(HOT, END, "right"),
  hot: pop(34.0, END, "up"),
  "hot-k": type(34.1, 22),
  "hot-r1": pop(34.3, END, "left"),
  "hot-r2": pop(34.45, END, "left"),
  "hot-b1": pop(34.6, END, "up"),
  "hot-b2": pop(34.7, END, "up"),
};

/** Returns the CSS split into files under 300 lines (repo rule), in clock order. */
const NL = String.fromCharCode(10);

export function buildCss() {
  const head = (n) => `/* GENERATED by rhj/timeline.mjs (part ${n}). Do not edit by hand: change TIMELINE there and re-run it.
   Master clock ${DURATION}s (1 s = ${100 / DURATION}%). Storyboard: docs/website/motion/hero.md */
`;
  const keys = Object.keys(TIMELINE);
  const blocks = [keys.map((k) => `.rhj-k-${k} { animation-name: rhj-${k}-life; }`).join(NL)];
  for (const k of keys) blocks.push(keyframes(k, TIMELINE[k]));
  const parts = [];
  let cur = [];
  let lines = 0;
  for (const b of blocks) {
    const n = b.split(NL).length + 1;
    if (lines + n > 280 && cur.length) { parts.push(cur); cur = []; lines = 0; }
    cur.push(b);
    lines += n;
  }
  parts.push(cur);
  return parts.map((p, i) => head(i + 1) + NL + p.join(NL) + NL);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const dir = dirname(fileURLToPath(import.meta.url));
  buildCss().forEach((css, i) => {
    const out = join(dir, `rhj-timeline-${i + 1}.css`);
    writeFileSync(out, css);
    console.log(`wrote ${out}`);
  });
}
