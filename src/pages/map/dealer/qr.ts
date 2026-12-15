/** Spec 0053: the QR code's modules. The library (qrcode-generator, MIT, about 7 KB gzipped)
 * loads here only, when a dealer taps Save picture; never in the page's first chunk. */
import { MAP_ORIGIN } from "@/config/site";
import { isCode } from "@/tracking/beacon";

export async function qrMatrix(text: string): Promise<boolean[][]> {
  const { default: qrcode } = await import("qrcode-generator");
  const code = qrcode(0, "M");
  code.addData(text);
  code.make();
  const n = code.getModuleCount();
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => code.isDark(r, c)));
}

/** The picture's QR target: this dealer map on the map origin (`https://map.righthand.pk/<society>/<handle>`)
 * with `s=qr`, and the page's own `r` when it has a valid one. */
export function qrUrl(href: string, origin = MAP_ORIGIN) {
  const at = new URL(href), r = at.searchParams.get("r") ?? "";
  const q = new URLSearchParams({ s: "qr" });
  if (isCode(r)) q.set("r", r);
  return `${origin}${at.pathname.replace(/\/$/, "")}?${q}`;
}
