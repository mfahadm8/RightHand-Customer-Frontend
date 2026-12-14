/** Spec 0054: `/map/<society>` reads `m/<society>/listings.json`; no file, a bad file or a failed
 * fetch leaves the plain map with no error. The pin code (`publicKit.ts`) loads only once the file
 * is there, and finds each card's plot through the search files as the 0053 dealer pins do. */
import { useEffect, useState } from "react";
import type { MapIndex } from "@/pages/plot/societyMap";
import type { Offer } from "./publicPins";
import type * as KitModule from "./publicKit";

export interface PublicPin { plot: string; b: string; n: string; ll: [number, number]; offers: Offer[] }
export interface PublicMap { pins: PublicPin[]; kit: typeof KitModule }

export function usePublicMap(society: string, index: MapIndex | null, on: boolean): PublicMap | null {
  const [got, setGot] = useState<PublicMap | null>(null);
  useEffect(() => {
    if (!on || !index) return;
    let live = true;
    fetch(`/m/${society}/listings.json`, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((file: unknown) => file && import("./publicKit").then((kit) => kit.pinsOf(file, index).then((pins) => live && pins.length && setGot({ pins, kit }))))
      .catch(() => {});
    return () => void (live = false);
  }, [society, index, on]);
  return on ? got : null;
}
