/** Spec 0051: buyer page events as GETs of the static `/e.gif`, read later from the CloudFront logs.
 * No cookie, no storage, no third party. A send never throws and never blocks the page. */
type Value = string | number | undefined;
type Fields = Record<string, Value>;

const B62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const CHANNELS = ["wa", "st", "fb", "ig", "qr", "copy", "grp"];
/** A dealer code is 6 base62 chars; each reshare adds `.xxxx`, at most 3 levels (as the backend parses). */
const CODE = /^[0-9A-Za-z]{6}(\.[0-9A-Za-z]{4}){0,3}$/;
const MAX_LEVELS = 3;
const MARKS = [15, 60, 180, 600];
/** A well-formed `r` (spec 0051), for links that pass the page's code on (spec 0053 QR). */
export const isCode = (r: string) => CODE.test(r);

export const randomCode = (n: number) => Array.from({ length: n }, () => B62[Math.floor(Math.random() * 62)]).join("");

/** `r` and `s` from the page URL (bad values dropped) and the per-load visit id, kept in memory only. */
export function visitFrom(search: string) {
  const q = new URLSearchParams(search);
  const r = q.get("r") ?? "", s = q.get("s") ?? "";
  return { r: CODE.test(r) ? r : "", s: CHANNELS.includes(s) ? s : "", v: randomCode(8) };
}
const visit = visitFrom(typeof window === "undefined" ? "" : window.location.search);
let page: Fields = {};

/** `/e.gif?k=…&p=…&d=…&r=…&s=…&v=…[&extra]`; empty values are left out (no `d` without a dealer). */
export function eventUrl(k: string, extra: Fields = {}) {
  const q = new URLSearchParams();
  for (const [key, val] of Object.entries({ k, p: page.p, d: page.d, r: visit.r, s: visit.s, v: visit.v, ...extra }))
    if (val !== undefined && val !== "") q.set(key, String(val));
  return `/e.gif?${q}`;
}

export function send(k: string, extra?: Fields) {
  try {
    new Image().src = eventUrl(k, extra);
  } catch { /* a lost event never breaks the page */ }
}
const sent = new Set<string>();
/** For parts a buyer may touch many times (dragging then and now): one event per visit. */
export const sendOnce = (k: string, extra?: Fields) => void (sent.has(k) || (sent.add(k), send(k, extra)));

export const roundLL = ([lat, lng]: [number, number]) => `${lat.toFixed(2)},${lng.toFixed(2)}`;

/** A reshare's code: `<parent>.<4 base62>`; the same code once the parent is 3 levels deep;
 * "" when the page came without a code (the plain link goes out, no `share` event). */
export function childCode(parent = visit.r) {
  if (!CODE.test(parent)) return "";
  return parent.split(".").length > MAX_LEVELS ? parent : `${parent}.${randomCode(4)}`;
}
/** The page's own link with `r=<child>`; the channel it goes out on is unknown, so `s` is dropped. */
export function shareUrl(href: string, c: string) {
  const u = new URL(href);
  if (c) u.searchParams.set("r", c);
  else u.searchParams.delete("r");
  u.searchParams.delete("s");
  u.hash = "";
  return u.toString();
}

/** The buyer reshares this page with a child code under theirs (sent once shared).
 * A page that came without a code shares the plain link and sends no `share`. */
export function sharePage(title: string) {
  const c = childCode(), url = shareUrl(window.location.href, c);
  const shared = () => c && send("share", { c });
  if (!navigator.share) return (shared(), void window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank", "noopener"));
  navigator.share({ title, url }).then(shared, () => {});
}

async function phoneModel() {
  try {
    const ua = navigator.userAgent, guess = /iPhone/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : "";
    type Hints = { getHighEntropyValues?: (h: string[]) => Promise<{ model?: string }> };
    const hints = (navigator as Navigator & { userAgentData?: Hints }).userAgentData;
    return (await hints?.getHighEntropyValues?.(["model"]).catch(() => null))?.model || guess;
  } catch {
    return "";
  }
}

/** `open` for this page (`p` plot code, `d` dealer handle), then `t` at 15 s, 1, 3 and 10 min of
 * visible time. Returns a stop function for the timer. */
export function sendOpen(where: { p?: string; d?: string }) {
  page = where;
  let seconds = 0, timer: ReturnType<typeof setInterval> | undefined;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone, lg = navigator.language;
    void phoneModel().then((m) => send("open", { m, tz, lg }));
    timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      seconds += 1;
      if (MARKS.includes(seconds)) send("t", { t: seconds });
      if (seconds >= MARKS[MARKS.length - 1]) clearInterval(timer);
    }, 1000);
  } catch { /* never breaks the page */ }
  return () => clearInterval(timer);
}
