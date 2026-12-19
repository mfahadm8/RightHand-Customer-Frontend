/** Spec 0036: one clean picture of the plot on the society plan, the way dealers crop the plan by
 * hand. The map is the whole picture; a short caption sits at its foot, above WhatsApp's reply bar. */
import { drawQr } from "@/pages/map/dealer/qr";
import type { MapPlot } from "../societyMap";
import { inFrame, merged, tagAt, type Place } from "./labels";

export type Size = "status" | "feed" | "square";
type Ring = [number, number][];
/** Width, height, where the caption ends (Status: above the 340 px reply bar), caption font size. */
export const SIZES: Record<Size, [number, number, number, number]> = {
  status: [1080, 1920, 1560, 46], feed: [1080, 1350, 1290, 42], square: [1080, 1080, 1030, 38],
};
/** The QR side in pixels: big enough to scan off a phone screen held up to another phone. */
const QR_SIDE = 240;
/** Plot numbers stay at least this big in a share picture (backend spec 0066). */
export const NUMBER_PX = 22;
const SCALE: Record<Size, number> = { status: 3.6, feed: 3.2, square: 3.2 }; // pixels a metre
/** Amenity areas as the plan prints them (backend spec 0066: the preview uses the same); the label comes from the translations. */
export const AMENITY_FILL: Record<string, string> = {
  mosque: "#f2e94e", park: "#3fae49", school: "#7fb3e6", commercial: "#7aafde", ground: "#8fd18a",
  hospital: "#f28b82", graveyard: "#bdbdbd", gate: "#9e9e9e", anchor: "#fecdd3",
  lake: "#02aff3", deck: "#00a85a",
};
/** Any kind not above is still drawn, with its name (spec 0059: nothing traced is left out). */
const OTHER_FILL = "#d4d4d4";
/** The plan's white paper, and a street's thin edge (backend spec 0066). */
const PAPER = "#ffffff", EDGE = "#bebab2";
const FONT = '"Poppins", "Helvetica Neue", sans-serif';
export type Line = { text: string; weight: number; scale: number; colour?: string };
export interface Scene {
  own: Ring;
  /** The plot's own number, written in white on it ("113", "8269-A"). */
  number: string;
  centre: [number, number]; // [lat, lng]
  plots: MapPlot[];
  /** `o`: a traced amenity area's outline ([lng, lat]), filled under the plots (backend spec 0066). */
  places: Place[];
  lines: Line[];
  brand: { text: string; logo: CanvasImageSource | null } | null;
  /** Spec 0059: block boundaries with their names, and traced roads (width in metres). */
  blocks: { name: string; ring: Ring }[];
  roads: { o: Ring; name?: string; w?: number }[];
  /** Spec 0036: the QR's modules for this plot's page, drawn at the foot's right (Fahad, 2026-12-17). */
  qr: boolean[][] | null;
}


export const font = (g: CanvasRenderingContext2D, weight: number, px: number) => (g.font = `${weight} ${Math.round(px)}px ${FONT}`);

/** The angle of the plot's longest side, so the map can turn it upright like the plan. */
function upright(ring: Ring, lat: number): number {
  const k = Math.cos((lat * Math.PI) / 180);
  let best = 0, len = 0;
  for (let i = 0; i + 1 < ring.length; i++) {
    const dx = (ring[i + 1][0] - ring[i][0]) * k, dy = ring[i + 1][1] - ring[i][1], l = Math.hypot(dx, dy);
    if (l > len) {
      len = l;
      best = Math.atan2(dy, dx);
    }
  }
  const rot = Math.PI / 2 - best;
  return ((rot + Math.PI * 2.5) % Math.PI) - Math.PI / 2; // the smaller of the two turns
}

function path(g: CanvasRenderingContext2D, ring: Ring, at: (p: [number, number]) => [number, number]) {
  g.beginPath();
  ring.forEach((p, i) => (i ? g.lineTo : g.moveTo).apply(g, at(p)));
  g.closePath();
}

function map(g: CanvasRenderingContext2D, W: number, H: number, size: Size, s: Scene) {
  const [lat, lng] = s.centre, scale = SCALE[size], rot = upright(s.own, lat);
  const kx = Math.cos((lat * Math.PI) / 180) * 111_320, ky = 110_540, co = Math.cos(rot), si = Math.sin(rot);
  const cy = H * (size === "status" ? 0.4 : 0.38);
  const at = ([x0, y0]: [number, number]): [number, number] => {
    const x = (x0 - lng) * kx, y = (y0 - lat) * ky;
    return [W / 2 + (x * co - y * si) * scale, cy - (x * si + y * co) * scale];
  };
  const inside = ([x, y]: number[], m: number) => x > -m && x < W + m && y > -m && y < H + m;
  g.fillStyle = PAPER; // our own plan only, no satellite (spec 0059)
  g.fillRect(0, 0, W, H);
  g.lineCap = g.lineJoin = "round";
  for (const [colour, extra] of [[EDGE, 3], [PAPER, 0]] as const) { // white streets with a thin edge, like the plan
    g.strokeStyle = colour;
    for (const r of s.roads) {
      g.lineWidth = Math.max(4, (r.w ?? 8) * scale) + extra;
      line(g, r.o, at);
      g.stroke();
    }
  }
  g.lineWidth = 1.5;
  g.strokeStyle = "#8c8577";
  for (const a of s.places) {
    if (!a.o || a.o.length < 3) continue;
    path(g, a.o, at);
    g.fillStyle = AMENITY_FILL[a.kind] ?? OTHER_FILL;
    g.fill();
    g.stroke();
  }
  g.lineWidth = Math.max(1, scale * 0.35);
  g.strokeStyle = "#8c8577";
  for (const p of s.plots) {
    path(g, p.o, at);
    g.fillStyle = p.fill || "#f3f1ec";
    g.fill();
    g.stroke();
  }
  g.lineWidth = 4;
  g.strokeStyle = "#111";
  for (const b of s.blocks) {
    path(g, b.ring, at);
    g.stroke();
  }
  g.fillStyle = "#3d3a35";
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const p of s.plots) {
    if (p.n && inside(at(mid(p.o)), 20)) plotNumber(g, p.n, p.o.map(at), NUMBER_PX);
  }
  font(g, 700, Math.max(24, scale * 6));
  for (const b of s.blocks) { // the name just inside the block's foot
    const pts = b.ring.map(at), x = pts.reduce((t, p) => t + p[0], 0) / pts.length, y = Math.max(...pts.map((p) => p[1])) - 30;
    if (b.name && inside([x, y], -60)) g.fillText(b.name.toUpperCase(), x, y);
  }
  font(g, 600, Math.max(22, scale * 5));
  for (const r of s.roads) {
    const m = at(mid(r.o));
    if (r.name && inside(m, -40)) g.fillText(r.name, m[0], m[1]);
  }
  for (const a of merged(s.places)) { // small tags, one per name within 60 m, never pulled in from outside
    const [ax, ay] = at([a.lng, a.lat]);
    if (!a.label || !inFrame([ax, ay], W, H, 16)) continue;
    font(g, 600, Math.max(22, scale * 5));
    const tag = tagAt(ax, g.measureText(a.label).width, W, !!a.o);
    g.textAlign = tag.align;
    if (!a.o) {
      g.fillStyle = AMENITY_FILL[a.kind] ?? OTHER_FILL;
      g.strokeStyle = "#ffffff";
      g.lineWidth = 3;
      g.beginPath();
      g.arc(ax, ay, 9, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
    g.lineWidth = 6;
    g.strokeStyle = "#ffffff";
    g.strokeText(a.label, tag.x, ay);
    g.fillStyle = "#1a1a1a";
    g.fillText(a.label, tag.x, ay);
  }
  g.textAlign = "center";
  path(g, s.own, at); // the plot, then a plain arrow from the side like a finger on the plan
  g.fillStyle = "#e11d48";
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = "#111";
  g.stroke();
  g.fillStyle = "#ffffff"; // the plot's own number on it (backend spec 0066)
  if (s.number) plotNumber(g, s.number, s.own.map(at), Math.max(NUMBER_PX, scale * 5));
  const [px, py] = at(mid(s.own)), r = Math.max(46, scale * 14);
  g.lineWidth = 7;
  g.strokeStyle = "#e11d48";
  g.beginPath();
  g.arc(px, py, r, 0, Math.PI * 2);
  g.stroke();
  g.save();
  g.translate(px + r + 12, py);
  g.fillStyle = "#111";
  g.beginPath();
  [[0, 0], [46, -30], [46, -12], [170, -12], [170, 12], [46, 12], [46, 30]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
  g.restore();
  g.save(); // north arrow, below Status's top bar
  g.translate(W - 70, Math.max(300, H * 0.16));
  g.rotate(-rot);
  g.fillStyle = "#111";
  g.beginPath();
  [[0, -34], [14, 12], [0, 4], [-14, 12]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
  font(g, 700, 24);
  g.fillText("N", 0, 36);
  g.restore();
}

/** A plot number, turned along the plot when it is too wide for it (the plan prints them so). */
function plotNumber(g: CanvasRenderingContext2D, text: string, pts: [number, number][], px: number) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  font(g, 600, px);
  g.save();
  g.translate((Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2);
  if (g.measureText(text).width > w * 0.9 && h > w) g.rotate(-Math.PI / 2);
  g.fillText(text, 0, 0);
  g.restore();
}

function line(g: CanvasRenderingContext2D, ring: Ring, at: (p: [number, number]) => [number, number]) {
  g.beginPath();
  ring.forEach((p, i) => (i ? g.lineTo : g.moveTo).apply(g, at(p)));
}

function mid(ring: Ring): [number, number] {
  const r = ring.length > 1 && ring[0][0] === ring.at(-1)![0] && ring[0][1] === ring.at(-1)![1] ? ring.slice(0, -1) : ring;
  return [r.reduce((t, p) => t + p[0], 0) / r.length, r.reduce((t, p) => t + p[1], 0) / r.length];
}

/** White text on a soft shade at the foot of the picture; returns where the text ends. */
function caption(g: CanvasRenderingContext2D, W: number, H: number, bottom: number, lines: Line[], px: number, room: number): number {
  const lh = px * 1.28;
  let y = bottom - lines.reduce((t, l) => t + lh * Math.max(0.8, l.scale), 0);
  const shade = g.createLinearGradient(0, y - px * 1.5, 0, H);
  shade.addColorStop(0, "rgba(0,0,0,0)");
  shade.addColorStop(0.3, "rgba(0,0,0,.42)");
  shade.addColorStop(1, "rgba(0,0,0,.55)");
  g.fillStyle = shade;
  g.fillRect(0, y - px * 1.5, W, H - y + px * 1.5);
  g.textAlign = "start";
  g.textBaseline = "alphabetic";
  g.shadowColor = "rgba(0,0,0,.6)";
  g.shadowBlur = 8;
  for (const l of lines) {
    font(g, l.weight, px * l.scale);
    g.fillStyle = l.colour ?? "#fff";
    y += lh * Math.max(0.8, l.scale);
    g.fillText(l.text, 44, y - lh * 0.25, room);
  }
  g.shadowBlur = 0;
  return y;
}

/** "Founding dealer on [RightHand] righthand.pk" or "Map by [RightHand] righthand.pk". */
function brand(g: CanvasRenderingContext2D, y: number, b: NonNullable<Scene["brand"]>) {
  const h = 40, w = b.logo ? (h * 686) / 140 : 0, x = 44;
  font(g, 500, 30);
  g.fillStyle = "rgba(255,255,255,.9)";
  g.textBaseline = "middle";
  g.fillText(b.text, x, y);
  const tw = g.measureText(b.text).width;
  if (b.logo) g.drawImage(b.logo, x + tw + 10, y - h / 2 - 1, w, h);
  font(g, 700, 30);
  g.fillStyle = "#fff";
  g.fillText("righthand.pk", x + tw + w + 22, y);
}

export function draw(canvas: HTMLCanvasElement, size: Size, s: Scene) {
  const [W, H, bottom, px] = SIZES[size];
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("no_canvas");
  map(g, W, H, size, s);
  const side = s.qr ? QR_SIDE : 0;
  const end = caption(g, W, H, bottom - (s.brand ? 56 : 0), s.lines, px, W - 88 - (side && side + 24));
  if (s.brand) brand(g, end + 16, s.brand);
  if (s.qr) drawQr(g, s.qr, W - 44 - side, bottom - side, side);
}
