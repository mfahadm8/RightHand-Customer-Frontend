/** Share from the map's plot sheet; its own file so it loads with the sheet, not the map (150 KB budget). */
/** Spec 0052: the plot's own share link (`/plot/<code>/`, with its satellite preview for WhatsApp),
 * made on the first share; the map link when the API is unreachable. */
export async function plotShareLink(society: string, code: string, base: string): Promise<string> {
  const fallback = `${window.location.origin}/${society}?plot=${encodeURIComponent(code)}`;
  try {
    const res = await fetch(`${base.replace(/\/+$/, "")}/public/plots/${society}/${encodeURIComponent(code)}/share`, { method: "POST" });
    const url = res.ok ? ((await res.json()) as { url?: unknown }).url : null;
    if (typeof url !== "string" || !url.startsWith("https://")) return fallback;
    await warm(url);
    return url;
  } catch {
    return fallback;
  }
}

/** The phone's share sheet (WhatsApp and the rest), else WhatsApp on the web. */
export function shareTo(url: string, title: string) {
  if (navigator.share) return void navigator.share({ title, url }).catch(() => undefined);
  window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, "_blank", "noopener");
}

/** Opens the page and its picture from this device first, so the nearby CloudFront server has
 * them when WhatsApp asks: WhatsApp gives up on a slow first fetch and keeps a blank card
 * (Fahad, 2026-12-17). At most 2.5 s, so the share sheet still opens on the same tap. */
export async function warm(url: string, ms = 2500): Promise<void> {
  const run = async () => {
    const page = await (await fetch(url)).text();
    const image = /property="og:image" content="([^"]+)"/.exec(page)?.[1];
    if (image) await (await fetch(image, { mode: "no-cors" })).blob();
  };
  await Promise.race([run().catch(() => undefined), new Promise((ok) => setTimeout(ok, ms))]);
}
