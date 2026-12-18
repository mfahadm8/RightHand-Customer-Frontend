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

/** Spec 0036: a plot picture's QR target, this plot's own page on the host the picture was made on, with
 * `s=qr` and the page's valid `r` kept. `plot` (the society map page) adds `?plot=<code>`, which opens on it. */
export function plotQrUrl(href: string, plot?: string) {
  const at = new URL(href), r = at.searchParams.get("r") ?? "";
  const q = new URLSearchParams(plot ? { plot } : {});
  q.set("s", "qr");
  if (isCode(r)) q.set("r", r);
  return `${at.origin}${at.pathname}?${q}`;
}

/** The QR on white with its 4-module quiet zone, `size` pixels a side at most. */
export function drawQr(g: CanvasRenderingContext2D, m: boolean[][], x: number, y: number, size: number) {
  const n = m.length, cell = Math.floor(size / (n + 8)), side = cell * (n + 8), at = (i: number) => (i + 4) * cell;
  g.fillStyle = "#fff";
  g.fillRect(x, y, side, side);
  g.fillStyle = "#000";
  m.forEach((row, r) => row.forEach((dark, c) => dark && g.fillRect(x + at(c), y + at(r), cell, cell)));
}
