/** Spec 0036: one clean picture of the plot on the society plan, the way dealers crop the plan by
 * hand. The map is the whole picture; a short caption sits at its foot, above WhatsApp's reply bar. */
import { drawQr } from "@/pages/map/dealer/qr";
import type { MapPlot } from "../societyMap";

export type Size = "status" | "feed" | "square";
type Ring = [number, number][];
/** Width, height, where the caption ends (Status: above the 340 px reply bar), caption font size. */
export const SIZES: Record<Size, [number, number, number, number]> = {
  status: [1080, 1920, 1560, 46], feed: [1080, 1350, 1290, 42], square: [1080, 1080, 1030, 38],
};
/** The QR side in pixels: big enough to scan off a phone screen held up to another phone. */
const QR_SIDE = 240;
const SCALE: Record<Size, number> = { status: 3.6, feed: 3.2, square: 3.2 }; // pixels a metre
/** Amenity blocks as the plan prints them; the label comes from the translations. */
export const AMENITY_FILL: Record<string, string> = {
  mosque: "#f2e94e", park: "#3fae49", school: "#7fb3e6", commercial: "#f4a259", ground: "#8fd18a",
  hospital: "#f28b82", graveyard: "#bdbdbd", gate: "#9e9e9e", anchor: "#fecdd3",
};
/** Any kind not above is still drawn, with its name (spec 0059: nothing traced is left out). */
const OTHER_FILL = "#d4d4d4";
/** The site's light map grey, Leaflet's background (Fahad, 2026-12-16). */
const MAP_GREY = "#dddddd";
const FONT = '"Poppins", "Helvetica Neue", sans-serif';
export type Line = { text: string; weight: number; scale: number; colour?: string };
export interface Scene {
  own: Ring;
  centre: [number, number]; // [lat, lng]
  plots: MapPlot[];
  places: { kind: string; label: string; lat: number; lng: number }[];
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
  g.fillStyle = MAP_GREY; // our own plan only, no satellite (spec 0059)
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "#ffffff";
  g.lineCap = g.lineJoin = "round";
  for (const r of s.roads) {
    g.lineWidth = Math.max(4, (r.w ?? 8) * scale);
    line(g, r.o, at);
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
  font(g, 600, scale * 3.1);
  g.fillStyle = "#3d3a35";
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const p of s.plots) {
    const m = at(mid(p.o));
    if (p.n && inside(m, 20)) g.fillText(p.n, m[0], m[1]);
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
  for (const a of s.places) {
    const [ax, ay] = at([a.lng, a.lat]), fillColour = AMENITY_FILL[a.kind] ?? OTHER_FILL;
    if (!a.label || !inside([ax, ay], 60)) continue;
    font(g, 700, Math.max(22, scale * 7));
    const w = g.measureText(a.label).width + 30, h = Math.max(44, scale * 14);
    const x = Math.min(Math.max(ax, w / 2 + 8), W - w / 2 - 8), y = Math.min(Math.max(ay, h / 2 + 8), H - h / 2 - 8); // whole label in frame
    g.fillStyle = fillColour;
    g.strokeStyle = "#4a4a4a";
    g.lineWidth = 2;
    g.fillRect(x - w / 2, y - h / 2, w, h);
    g.strokeRect(x - w / 2, y - h / 2, w, h);
    g.fillStyle = "#1a1a1a";
    g.fillText(a.label, x, y + 1);
  }
  path(g, s.own, at); // the plot, then a plain arrow from the side like a finger on the plan
  g.fillStyle = "#e11d48";
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = "#111";
  g.stroke();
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
