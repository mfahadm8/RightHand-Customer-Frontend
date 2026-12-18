/** Spec 0055 (Fahad 2026-12-15): after this many sets of pictures on the public map, the phone asks the
 * dealer to sign in. Counted on the phone only (localStorage): no server, no IP, nothing personal. */
export const NUDGE_AFTER = 5;
function count(key: string): number {
  try {
    const n = Number(localStorage.getItem(key) ?? 0) + 1;
    localStorage.setItem(key, String(n));
    return n;
  } catch {
    return 0; // private mode: no nudge
  }
}
export const countMade = () => count("rh-pictures-made");
/** Backend spec 0062: plot searches on the public map, counted the same way; Google is offered after NUDGE_AFTER. */
export const countSearch = () => count("rh-plot-searches");
