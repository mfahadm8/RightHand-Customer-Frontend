// Generates rhj-timeline-<n>.css: the master-clock keyframes for RightHandHeroAnimation.
// Same technique as Calls Insight's hero (CallsInsightHeroAnimation.css): one master loop, every animated
// node has its own "-life" keyframe whose percentages place it on the clock, no JS timers.
// Edit the TIMELINE below (seconds), then run:  node src/components/ci/hero-animation/rhj/timeline.mjs
// Storyboard and frame table: docs/website/motion/hero.md

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const DURATION = 16; // seconds; 1 s = 6.25 %
const END = 15.35; // loop-out: everything still on screen leaves here, the stage is empty for the last ~0.4 s

// CI easing: fast acceleration, a small overshoot, a short settle (cubic-bezier(.16,.9,.22,1.14)).
const POP_EASE = "cubic-bezier(.16,.9,.22,1.14)";
const GROW_EASE = "cubic-bezier(.2,.8,.2,1)";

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

/** CI popup arrival: blur + offset -> overshoot -> settle in ~0.4 s; soft exit at b. */
const pop = (a, b = END, dir = "up") => {
  const [t0, over, settle] = FROM[dir];
  const hidden = `opacity:0; filter:blur(5px); transform:${t0};`;
  const shown = "opacity:1; filter:blur(0); transform:none;";
  return [
    [0, hidden], [a, hidden, POP_EASE],
    [a + 0.26, `opacity:1; filter:blur(0); transform:${over};`],
    [a + 0.33, `transform:${settle};`],
    [a + 0.42, shown], [b, shown],
    [b + 0.3, "opacity:0; filter:blur(2px); transform:translateY(-1cqw);"],
    [DURATION, "opacity:0; filter:blur(2px); transform:translateY(-1cqw);"],
  ];
};

/** CI clip-path typewriter (cih3-popup-copy-type): one pre-broken line, steps(chars). */
const type = (a, dur, chars, b = END + 0.3) => {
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

// The phone shell stays opaque (the capsule never shows through); only its contents fade when a card is in focus.
const PHONE_ON = "opacity:1; filter:none; transform:none;";
const PHONE_DIM = "opacity:1; filter:none; transform:scale(.97);";
const PHONE_FAR = "opacity:1; filter:none; transform:scale(.95);";
const IN_ON = "opacity:1; filter:none;";
const IN_DIM = "opacity:.42; filter:saturate(.5);";
const IN_FAR = "opacity:.3; filter:saturate(.4);";

/** The whole story in seconds. Keys become .rhj-k-<key> and @keyframes rhj-<key>-life. */
export const TIMELINE = {
  // Backdrop and phone
  capsule: [
    [0, "transform:translateY(.6cqw) scale(.99);", "ease-in-out"],
    [8, "transform:translateY(-.5cqw) scale(1.01);", "ease-in-out"],
    [DURATION, "transform:translateY(.6cqw) scale(.99);"],
  ],
  phone: [
    [0, "opacity:0; filter:blur(5px); transform:translateY(3cqw) scale(.95);", POP_EASE],
    [0.3, "opacity:1; filter:blur(0); transform:translateY(-.3cqw) scale(1.01);"],
    [0.42, PHONE_ON], [3.45, PHONE_ON, GROW_EASE], [3.8, PHONE_DIM], [5.95, PHONE_DIM, GROW_EASE],
    [6.25, PHONE_ON], [9.3, PHONE_ON, GROW_EASE], [9.65, PHONE_DIM], [12.1, PHONE_DIM, GROW_EASE],
    [12.45, PHONE_FAR], [END, PHONE_FAR],
    [END + 0.35, "opacity:0; filter:blur(3px); transform:translateY(-1.5cqw) scale(.95);"],
    [DURATION, "opacity:0; filter:blur(3px); transform:translateY(-1.5cqw) scale(.95);"],
  ],

  "phone-in": [
    [0, IN_ON], [3.45, IN_ON, GROW_EASE], [3.8, IN_DIM], [5.95, IN_DIM, GROW_EASE], [6.25, IN_ON],
    [9.3, IN_ON, GROW_EASE], [9.65, IN_DIM], [12.1, IN_DIM, GROW_EASE], [12.45, IN_FAR], [DURATION, IN_FAR],
  ],

  // Clock chips: 11:40 pm, then the next morning
  night: pop(0.2, 12.0, "left"),
  day: pop(12.25, END, "left"),

  // 1. Buyer at 11:40 pm
  "m1-row": grow(0.45, 20),
  m1: pop(0.45, END, "left"),
  "m1-l1": type(0.58, 0.22, 20),
  "m1-l2": type(0.8, 0.16, 15),

  // 2. RightHand typing, then the holding line in his tone
  "m2-row": grow(1.45, 12, 2.3, 0.2),
  m2: pop(1.45, 2.15, "right"),
  "m3-row": grow(2.35, 24),
  m3: pop(2.35, END, "right"),
  "m3-l1": type(2.5, 0.25, 25),
  "m3-l2": type(2.75, 0.25, 24),

  // 3. One-tap ask to the dealer's phones, Haan tapped
  ask: pop(3.65, 5.95, "right"),
  "ask-l0": type(3.75, 0.2, 26, 6.25),
  "ask-l1": type(3.9, 0.22, 25, 6.25),
  "ask-l2": type(4.12, 0.22, 29, 6.25),
  "ask-b1": pop(4.2, 5.95, "up"),
  "ask-b2": pop(4.27, 5.95, "up"),
  "ask-b3": pop(4.34, 5.95, "up"),
  "ask-rip": ripple(4.55),
  "ask-press": press(4.57, 6.25),
  "ask-foot": type(4.75, 0.2, 34, 6.25),

  // 4. Buyer gets the confirmed demand
  "m4-row": grow(6.15, 30),
  m4: pop(6.15, END, "right"),
  "m4-l1": type(6.3, 0.22, 24),
  "m4-l2": type(6.52, 0.2, 19),
  "m4-l3": type(6.72, 0.2, 20),
  proof: pop(6.55, 9.25, "up"),
  "m5-row": grow(7.65, 30),
  m5: pop(7.65, END, "left"),
  "m5-l1": type(7.8, 0.22, 25),
  "m5-l2": type(8.02, 0.2, 21),
  "m5-l3": type(8.22, 0.12, 11),

  // 5. Handoff: the buyer is told, the dealer gets the card and takes the chat
  "m6-row": grow(8.7, 20),
  m6: pop(8.7, END, "right"),
  "m6-l1": type(8.85, 0.2, 21),
  "m6-l2": type(9.05, 0.12, 12),
  hand: pop(9.5, 12.0, "up"),
  "hand-k": pop(9.62, 12.0, "left"),
  "hand-l1": type(9.78, 0.25, 30, 12.3),
  "hand-l2": type(10.03, 0.2, 24, 12.3),
  "hand-b1": pop(10.25, 12.0, "up"),
  "hand-b2": pop(10.33, 12.0, "up"),
  "hand-rip": ripple(10.75),
  "hand-press": press(10.77, 12.3),

  // 6. Next morning: he types hot, the hot list shows what buyers asked for
  me: pop(12.25, END, "right"),
  hot: pop(12.4, END, "up"),
  "hot-k": type(12.5, 0.2, 22),
  "hot-r1": pop(12.55, END, "left"),
  "hot-r2": pop(12.65, END, "left"),
  "hot-b1": pop(12.75, END, "up"),
  "hot-b2": pop(12.82, END, "up"),
  callout: pop(12.6, END, "right"),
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
