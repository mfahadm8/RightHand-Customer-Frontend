/** Spec 0055 (Fahad 2026-12-15): after this many sets of pictures on the public map, the phone asks the
 * dealer to sign in. Counted on the phone only (localStorage): no server, no IP, nothing personal. */
export const NUDGE_AFTER = 5;
const COUNT_KEY = "rh-pictures-made";
export function countMade(): number {
  try {
    const n = Number(localStorage.getItem(COUNT_KEY) ?? 0) + 1;
    localStorage.setItem(COUNT_KEY, String(n));
    return n;
  } catch {
    return 0; // private mode: no nudge
  }
}
