/** Spec 0064 (Fahad 2026-12-19): 5 free plot searches and shares together each month for anyone not signed in,
 * counted on the phone only (localStorage): no server, nothing personal. Clearing the browser resets it. */
export const FREE_USES = 5;
const KEY = "rh-map-uses";
const month = (now: Date) => now.toISOString().slice(0, 7);

/** Counts one search or share; false once this month's free ones are used (then nothing is counted). */
export function spendOne(now = new Date()): boolean {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") as { m?: string; n?: number };
    const n = (saved.m === month(now) ? saved.n ?? 0 : 0) + 1;
    if (n > FREE_USES) return false;
    localStorage.setItem(KEY, JSON.stringify({ m: month(now), n }));
    return true;
  } catch {
    return true; // private mode: no limit
  }
}
