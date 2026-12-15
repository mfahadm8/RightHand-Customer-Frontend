/** Spec 0057: an office's `s/<name>/site.json` and its dealers' `d/<handle>/stock.json` (spec 0049),
 * read from the same host. A forwarding name sends the buyer to the office's host, same path. */
import { SUBDOMAIN_ROOT } from "@/config/site";
import { fetchMyPlots, type MyPlots } from "@/pages/dealer/myPlots";
import { NAME } from "./host";

export interface Site { title: string; dealers: string[] }
export interface Office { title: string; dealers: { handle: string; stock: MyPlots }[] }

export const forwardUrl = (to: string, path: string, root = SUBDOMAIN_ROOT) => `https://${to}.${root}${path}`;

/** The site file; on `forward` the page is replaced and this never settles. */
export async function fetchSite(name: string, signal?: AbortSignal, go = (url: string) => window.location.replace(url)): Promise<Site> {
  const res = await fetch(`/s/${name}/site.json`, { signal, cache: "no-cache" });
  if (!res.ok) throw new Error("not_found");
  const s = (await res.json()) as { title?: unknown; forward?: unknown; dealers?: unknown };
  if (typeof s.forward === "string" && NAME.test(s.forward) && s.forward !== name) {
    go(forwardUrl(s.forward, window.location.pathname + window.location.search));
    return new Promise<never>(() => {});
  }
  const dealers = Array.isArray(s.dealers) ? s.dealers.filter((h): h is string => typeof h === "string") : [];
  return { title: typeof s.title === "string" && s.title ? s.title : name, dealers };
}

/** Every dealer's stock file in parallel; a missing or slow (over 8 s) one is left out, none at all is "not active". */
export async function fetchOffice(name: string, signal: AbortSignal): Promise<Office> {
  const site = await fetchSite(name, signal);
  const got = await Promise.allSettled(site.dealers.map((handle) => Promise.race([fetchMyPlots(handle, signal),
    new Promise<never>((_, no) => setTimeout(() => no(new Error("slow")), 8000))]).then((stock) => ({ handle, stock }))));
  const dealers = got.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
  if (!dealers.length) throw new Error("not_found");
  return { title: site.title, dealers };
}

/** One My plots list: each card keeps its dealer's WhatsApp link, handle (`d`) and name (`by`). */
export function mergeStock({ title, dealers }: Office): MyPlots {
  return {
    ...dealers[0].stock, title, handles: dealers.map((x) => x.handle),
    society: [...new Set(dealers.map((x) => x.stock.society))].join(", "),
    plots: dealers.flatMap(({ handle, stock }) => stock.plots.map((p) => ({ ...p, d: handle, by: stock.business.name }))),
  };
}
