/** Spec 0051: buyer page events as GETs of the static `/e.gif`, read later from the CloudFront logs.
 * No cookie, no storage, no third party. A send never throws and never blocks the page.
 * The part a page needs at open (`sendOpen`, `send`); `beacon.ts` adds sharing and once-only events,
 * so the dealer map loads those on the first tap (spec 0053 size budget). */
type Value = string | number | undefined;
export type Fields = Record<string, Value>;

const B62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const CHANNELS = ["wa", "st", "fb", "ig", "qr", "copy", "grp"];
/** A dealer code is 6 base62 chars; each reshare adds `.xxxx`, at most 3 levels (as the backend parses). */
export const CODE = /^[0-9A-Za-z]{6}(\.[0-9A-Za-z]{4}){0,3}$/;
const MARKS = [15, 60, 180, 600];

export const randomCode = (n: number) => Array.from({ length: n }, () => B62[Math.floor(Math.random() * 62)]).join("");

/** `r` and `s` from the page URL (bad values dropped) and the per-load visit id, kept in memory only. */
export function visitFrom(search: string) {
  const q = new URLSearchParams(search);
  const r = q.get("r") ?? "", s = q.get("s") ?? "";
  return { r: CODE.test(r) ? r : "", s: CHANNELS.includes(s) ? s : "", v: randomCode(8) };
}
export const visit = visitFrom(typeof window === "undefined" ? "" : window.location.search);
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
 * visible time; once per dealer when `d` lists several (spec 0057 office). Returns a stop function. */
export function sendOpen({ p, d }: { p?: string; d?: string | string[] }) {
  const ds = [d].flat();
  page = { p, d: ds[0] };
  const each = (k: string, extra: Fields) => ds.forEach((x) => send(k, { ...extra, d: x }));
  let seconds = 0, timer: ReturnType<typeof setInterval> | undefined;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone, lg = navigator.language;
    void phoneModel().then((m) => each("open", { m, tz, lg }));
    timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      seconds += 1;
      if (MARKS.includes(seconds)) each("t", { t: seconds });
      if (seconds >= MARKS[MARKS.length - 1]) clearInterval(timer);
    }, 1000);
  } catch { /* never breaks the page */ }
  return () => clearInterval(timer);
}
