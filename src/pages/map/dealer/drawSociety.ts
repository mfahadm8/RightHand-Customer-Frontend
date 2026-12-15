/** Spec 0053: the dealer's whole-society picture, drawn on the phone from the plan tiles (never
 * satellite imagery): the dealer's name and number on top, the plan with a stamp per block and a
 * gold pin per listed plot, and a QR code to the dealer's map at the foot. */
import { font } from "@/pages/plot/make/draw";
import { BLOCK_COLOUR, overlaps, type MapPlot } from "@/pages/plot/societyMap";

export type PicSize = "feed" | "status";
type LL = [number, number];
/** Width, height, and the safe band (Status: under the top bar and above the reply bar, as in spec 0036). */
export const PIC: Record<PicSize, [number, number, number, number]> = { feed: [1080, 1350, 0, 1350], status: [1080, 1920, 250, 1560] };
const HEAD = 190, FOOT = 290, PAD = 44, GOLD = "#fbbf24", INK = "#171717", WA_GREEN = "#25d366";

export interface SocietyScene {
  outlines: { b: string; hull: [number, number][] }[]; // [lng, lat]
  plots: MapPlot[];
  stamps: { ll: LL; more: number; label: string }[];
  pins: { ll: LL; text: string }[];
  name: string;
  phone: string;
  head: string;
  scan: string;
  updated: string;
  qr: boolean[][];
}

/** [lng, lat] -> canvas point, fitting the outlines (else the plots) into the box, north up. */
export function fit(rings: [number, number][][], [x0, y0, x1, y1]: number[]) {
  const pts = rings.flat(), lngs = pts.map((p) => p[0]), lats = pts.map((p) => p[1]);
  const [w0, w1, s0, n0] = [Math.min(...lngs), Math.max(...lngs), Math.min(...lats), Math.max(...lats)];
  const k = Math.cos((((s0 + n0) / 2) * Math.PI) / 180);
  const scale = Math.min((x1 - x0) / Math.max((w1 - w0) * k, 1e-9), (y1 - y0) / Math.max(n0 - s0, 1e-9));
  const ox = (x0 + x1) / 2 - (((w0 + w1) / 2 - w0) * k * scale), oy = (y0 + y1) / 2 + ((n0 + s0) / 2 - s0) * scale;
  return ([lng, lat]: [number, number]): [number, number] => [ox + (lng - w0) * k * scale, oy - (lat - s0) * scale];
}

function ring(g: CanvasRenderingContext2D, pts: [number, number][], at: (p: [number, number]) => [number, number]) {
  g.beginPath();
  pts.forEach((p, i) => (i ? g.lineTo : g.moveTo).apply(g, at(p)));
  g.closePath();
}

/** The WhatsApp mark: a white speech bubble on a green disc. */
function waMark(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
  g.fillStyle = WA_GREEN;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "#fff";
  g.lineWidth = Math.max(2, r / 7);
  g.beginPath();
  g.arc(x, y - r * 0.05, r * 0.5, Math.PI * 0.75, Math.PI * 2.55);
  g.lineTo(x - r * 0.55, y + r * 0.5);
  g.closePath();
  g.stroke();
}

type Box = number[];
/** Stamp sizes, largest first: name and number with the block's name above; number only; the disc. */
type Look = "full" | "phone" | "disc";

function stampBox(g: CanvasRenderingContext2D, [x, y]: [number, number], look: Look, name: string, phone: string): Box {
  if (look === "disc") return [x - 26, y - 26, x + 26, y + 26];
  font(g, 700, 24);
  const w1 = look === "full" ? g.measureText(name).width : 0;
  font(g, 800, 26);
  const w = Math.min(330, Math.max(w1, g.measureText(phone).width) + 78), h = look === "full" ? 70 : 52;
  return [x - w / 2, y - h / 2 - (look === "full" ? 34 : 0), x + w / 2, y + h / 2];
}

function stamp(g: CanvasRenderingContext2D, [x, y]: [number, number], look: Look, box: Box, s: SocietyScene["stamps"][number], name: string, phone: string) {
  const [left, , right, bottom] = box, w = right - left, h = look === "full" ? 70 : 52, top = bottom - h;
  if (look === "full") {
    g.fillStyle = "rgba(90,70,10,.85)";
    font(g, 700, 20);
    g.textAlign = "center";
    g.fillText(s.label.toUpperCase(), x, top - 16);
  }
  g.fillStyle = "#fff";
  g.strokeStyle = GOLD;
  g.lineWidth = 4;
  g.beginPath();
  g.roundRect(left, top, w, h, look === "disc" ? 26 : 14);
  g.fill();
  g.stroke();
  waMark(g, look === "disc" ? x : left + 32, y, 21);
  g.textAlign = "start";
  g.fillStyle = INK;
  if (look === "full") {
    font(g, 700, 24);
    g.fillText(name, left + 62, y - 10, w - 72);
  }
  font(g, 800, 26);
  if (look !== "disc") g.fillText(phone, left + 62, look === "full" ? y + 20 : y + 1, w - 72);
  if (!s.more) return;
  const badge = `+${s.more}`;
  font(g, 700, 22);
  const bw = g.measureText(badge).width + 20;
  g.fillStyle = INK;
  g.beginPath();
  g.roundRect(right - bw + 10, top - 14, bw, 32, 16);
  g.fill();
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.fillText(badge, right - bw / 2 + 10, top + 3);
}

const pinBox = (g: CanvasRenderingContext2D, [x, y]: [number, number], text: string): Box => {
  font(g, 700, 22);
  const w = g.measureText(text).width + 28;
  return [x - w / 2, y - 52, x + w / 2, y];
};

/** A labelled gold pin, or (where it would cover another mark) a gold dot. */
function pin(g: CanvasRenderingContext2D, [x, y]: [number, number], text: string, full: boolean) {
  g.fillStyle = GOLD;
  g.strokeStyle = INK;
  g.lineWidth = 2;
  g.beginPath();
  if (!full) {
    g.arc(x, y, 11, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    return;
  }
  font(g, 700, 22);
  const w = g.measureText(text).width + 28, h = 40, bottom = y - 12;
  g.roundRect(x - w / 2, bottom - h, w, h, 20);
  g.moveTo(x - 9, bottom);
  g.lineTo(x, y);
  g.lineTo(x + 9, bottom);
  g.fill();
  g.stroke();
  g.fillStyle = INK;
  g.textAlign = "center";
  g.fillText(text, x, bottom - h / 2 + 1);
}

/** Pins first (each is a listing), then stamps at the largest look that touches nothing placed. */
function layoutMarks(g: CanvasRenderingContext2D, s: SocietyScene, at: (p: [number, number]) => [number, number]) {
  const taken: Box[] = [], free = (b: Box) => !taken.some((t) => overlaps(t, b));
  const pins = s.pins.map((p) => {
    const pt = at([p.ll[1], p.ll[0]]), box = pinBox(g, pt, p.text), full = free(box);
    if (full) taken.push(box);
    return { pt, text: p.text, full };
  });
  const stamps = s.stamps.map((st) => {
    const pt = at([st.ll[1], st.ll[0]]);
    const looks = (["full", "phone", "disc"] as const).map((look) => ({ look, box: stampBox(g, pt, look, s.name, s.phone) }));
    const pick = looks.find((l) => l.look === "disc" || free(l.box))!;
    taken.push(pick.box);
    return { pt, st, ...pick };
  });
  return { pins, stamps };
}

function qr(g: CanvasRenderingContext2D, m: boolean[][], x: number, y: number, size: number) {
  const n = m.length, cell = Math.floor(size / (n + 8)), side = cell * (n + 8), at = (i: number) => (i + 4) * cell;
  g.fillStyle = "#fff";
  g.fillRect(x, y, side, side);
  g.fillStyle = "#000";
  m.forEach((row, r) => row.forEach((dark, c) => dark && g.fillRect(x + at(c), y + at(r), cell, cell)));
}

export function drawSociety(canvas: HTMLCanvasElement, size: PicSize, s: SocietyScene) {
  const [W, H, top, bottom] = PIC[size];
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("no_canvas");
  g.textBaseline = "middle";
  g.fillStyle = "#efece4";
  g.fillRect(0, 0, W, H);
  // The plan, north up, between the name on top and the QR at the foot.
  const box = [PAD, top + HEAD + 70, W - PAD, bottom - FOOT - 30];
  const rings = s.outlines.length ? s.outlines.map((o) => o.hull) : s.plots.map((p) => p.o);
  const at = fit(rings.length ? rings : [[[0, 0]]], box);
  const paint = (pts: [number, number][], fill: string) => {
    ring(g, pts, at);
    g.fillStyle = fill;
    g.fill();
  };
  s.outlines.forEach((o) => paint(o.hull, "#fbf8f0"));
  s.plots.forEach((p) => paint(p.o, p.fill || "#e7e1d3"));
  g.strokeStyle = BLOCK_COLOUR;
  g.lineWidth = 5;
  for (const o of s.outlines) {
    ring(g, o.hull, at);
    g.stroke();
  }
  const marks = layoutMarks(g, s, at);
  for (const m of marks.stamps) stamp(g, m.pt, m.look, m.box, m.st, s.name, s.phone);
  for (const p of marks.pins.sort((a, b) => Number(a.full) - Number(b.full))) pin(g, p.pt, p.text, p.full); // labels over dots
  // The dealer: name and number on a dark band (Status: from the very top, under its bar).
  g.fillStyle = INK;
  g.fillRect(0, 0, W, top + HEAD);
  g.textAlign = "start";
  g.fillStyle = "#fff";
  font(g, 700, 52);
  g.fillText(s.name, PAD, top + 62, W - PAD * 2);
  waMark(g, PAD + 28, top + 138, 28);
  g.fillStyle = GOLD;
  font(g, 800, 64);
  g.fillText(s.phone, PAD + 72, top + 140, W - PAD * 2 - 72);
  // The foot: what this is, and the QR to the live map.
  const foot = bottom - FOOT, side = FOOT - 48;
  g.fillStyle = "#fff";
  g.fillRect(0, foot, W, H - foot);
  qr(g, s.qr, W - PAD - side, foot + 24, side);
  const room = W - PAD * 3 - side;
  g.fillStyle = INK;
  font(g, 700, 44);
  g.fillText(s.head, PAD, foot + 72, room);
  font(g, 500, 32);
  g.fillText(s.scan, PAD, foot + 136, room);
  g.fillStyle = "#525252";
  font(g, 400, 28);
  g.fillText(s.updated, PAD, foot + 192, room);
}
