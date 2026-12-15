/** Spec 0053: the dealer map's events load after its bar and marks are drawn: the `open` part at
 * once, sharing and the rest on the first tap. Once loaded, `fn` runs in the same turn as the tap
 * (Web Share needs the tap's own turn); before that, after loading. */
import type * as Beacon from "@/tracking/beacon";

let ready: typeof Beacon | null = null;

export function withBeacon(fn: (b: typeof Beacon) => void) {
  if (ready) return fn(ready);
  import("@/tracking/beacon").then((b) => fn((ready = b)), () => {});
}

/** `open` with the dealer's handle (`d`; one per dealer on an office map), from the small part of the events module. */
export const sendDealerOpen = (d: string[]) => void import("@/tracking/beaconCore").then((b) => b.sendOpen({ d }), () => {});
