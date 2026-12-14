/** Spec 0051: buyer page events (`beaconCore.ts`), plus once-only events and resharing. */
import { CODE, randomCode, send, visit, type Fields } from "./beaconCore";

export { eventUrl, randomCode, send, sendOpen, visitFrom } from "./beaconCore";

const MAX_LEVELS = 3;
/** A well-formed `r` (spec 0051), for links that pass the page's code on (spec 0053 QR). */
export const isCode = (r: string) => CODE.test(r);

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

