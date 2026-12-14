/** Spec 0053: every society for the all-societies map, from the catalog the backend publishes
 * (`/m/societies.json`): live ones open their map, draft ones show as coming soon. */
import { decode } from "@/pages/plot/societyMap";

export interface Society {
  id: string;
  name: string;
  city?: string;
  live: boolean;
  centre?: [number, number];
  /** The scheme's edge from its plan, [lng, lat]; none until a plan is traced. */
  outline: [number, number][];
}

const SAFE = /^[a-z0-9-]{1,60}$/;

export async function fetchSocieties(url = "/m/societies.json"): Promise<Society[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("error");
  const data = (await res.json()) as { societies?: unknown };
  const list = Array.isArray(data.societies) ? (data.societies as Record<string, unknown>[]) : [];
  return list.filter((s) => typeof s.id === "string" && SAFE.test(s.id)).map((s) => ({
    id: s.id as string,
    name: typeof s.name === "string" ? s.name : (s.id as string),
    city: typeof s.city === "string" ? s.city : undefined,
    live: s.live === true,
    centre: Array.isArray(s.centre) && s.centre.length === 2 ? (s.centre as [number, number]) : undefined,
    outline: Array.isArray(s.outline) ? decode(s.outline as number[]) : [],
  }));
}

/** Societies whose name or city holds every typed word, live ones first. */
export function findSocieties(list: Society[], query: string): Society[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return list
    .filter((s) => words.every((w) => `${s.name} ${s.city ?? ""}`.toLowerCase().includes(w)))
    .sort((a, b) => Number(b.live) - Number(a.live) || a.name.localeCompare(b.name));
}
