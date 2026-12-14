/** Spec 0053: the dealer map's events load after its bar and marks are drawn. Once loaded, `fn`
 * runs in the same turn as the tap (Web Share needs the tap's own turn); before that, after loading. */
import type * as Beacon from "@/tracking/beacon";

let ready: typeof Beacon | null = null;

export function withBeacon(fn: (b: typeof Beacon) => void) {
  if (ready) return fn(ready);
  import("@/tracking/beacon").then((b) => fn((ready = b)), () => {});
}
