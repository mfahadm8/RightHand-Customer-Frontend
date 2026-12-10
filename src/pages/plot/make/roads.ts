/** Spec 0036: distances by road, worked out on the phone from the society plan alone. The plots
 * around the plot are drawn on a grid (2.5 m a cell); streets are the empty cells close to a plot;
 * the shortest walk along them from the plot's edge to each amenity is its distance by road. */
type Ring = [number, number][]; // [lng, lat]
export interface Place { kind: string; lat: number; lng: number }

const CELL = 2.5; // metres
const HALF = 1000; // the grid reaches this far from the plot
const STREET = Math.round(22 / CELL); // a street is never wider than 44 m
const SNAP = Math.round(200 / CELL); // an amenity point sits in the middle of its own ground
const START = Math.round(40 / CELL); // the plot's street is within 40 m of its middle // an amenity's point may sit inside its own ground
const N = (2 * HALF) / CELL;

/** Metres east and north of `[lat, lng]`, as grid columns and rows. */
function grid([lat, lng]: [number, number]) {
  const kx = (Math.cos((lat * Math.PI) / 180) * 111_320) / CELL, ky = 110_540 / CELL;
  return (p: [number, number]): [number, number] => [N / 2 + (p[0] - lng) * kx, N / 2 - (p[1] - lat) * ky];
}

/** Fills a ring's cells (even-odd scanlines at each row's middle). */
function fill(cells: Uint8Array, ring: [number, number][], value: number) {
  const ys = ring.map((p) => p[1]);
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(N - 1, Math.ceil(Math.max(...ys))); y++) {
    const cy = y + 0.5, xs: number[] = [];
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [x1, y1] = ring[i], [x2, y2] = ring[j];
      if ((y1 > cy) !== (y2 > cy)) xs.push(x1 + ((cy - y1) * (x2 - x1)) / (y2 - y1));
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2)
      for (let x = Math.max(0, Math.ceil(xs[k] - 0.5)); x <= Math.min(N - 1, Math.floor(xs[k + 1] - 0.5)); x++) cells[y * N + x] = value;
  }
}

const STEPS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];

/** The biggest connected stretch of `open` cells: the society's street network. Slivers left
 * between plots drawn back to back are small pockets, so they drop out here. */
function largest(open: Uint8Array): Uint8Array {
  const label = new Int32Array(N * N);
  let best = 0, bestSize = 0, next = 0;
  for (let c0 = 0; c0 < N * N; c0++) {
    if (!open[c0] || label[c0]) continue;
    const id = ++next, stack = [c0];
    let size = 0;
    label[c0] = id;
    while (stack.length) {
      const c = stack.pop()!, x = c % N, y = (c - x) / N;
      size++;
      for (const [dx, dy] of STEPS) {
        const nx = x + dx, ny = y + dy, n = ny * N + nx;
        if (nx < 0 || ny < 0 || nx >= N || ny >= N || !open[n] || label[n]) continue;
        label[n] = id;
        stack.push(n);
      }
    }
    if (size > bestSize) {
      best = id;
      bestSize = size;
    }
  }
  return Uint8Array.from(label, (l) => (l === best ? 1 : 0));
}

/** Shortest walks (in cells) over `open` cells from `from`: Dijkstra with a binary heap. */
function walk(open: Uint8Array, from: [number, number][]): Float64Array {
  const dist = new Float64Array(N * N).fill(Infinity);
  const heap: [number, number][] = [];
  const push = (d: number, c: number) => {
    heap.push([d, c]);
    for (let i = heap.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ; ) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  for (const [c, d] of from) {
    dist[c] = d;
    push(d, c);
  }
  while (heap.length) {
    const [d, c] = pop();
    if (d > dist[c]) continue;
    const x = c % N, y = (c - x) / N;
    for (const [dx, dy, w] of STEPS) {
      const nx = x + dx, ny = y + dy, n = ny * N + nx;
      if (nx < 0 || ny < 0 || nx >= N || ny >= N || !open[n] || d + w >= dist[n]) continue;
      dist[n] = d + w;
      push(d + w, n);
    }
  }
  return dist;
}

/** The nearest amenity of each kind by road, in metres. A kind with no street path is left out:
 * a straight line would mislead a buyer. */
export function roadDistances(own: Ring, plots: Ring[], places: Place[], centre: [number, number]): Record<string, number> {
  const at = grid(centre);
  const plot = new Uint8Array(N * N); // 1: a plot, 2: this plot
  plots.forEach((r) => fill(plot, r.map(at), 1));
  fill(plot, own.map(at), 2);
  // A one-cell gap between back-to-back plots is a drawing sliver, not a street: close it.
  const solid = plot.map((v, c) => {
    if (v) return v;
    const x = c % N, side = (d: number) => plot[c + d] ?? 0;
    return (x > 0 && x < N - 1 && side(-1) && side(1)) || (side(-N) && side(N)) ? 1 : 0;
  });
  // Streets: empty cells within STREET cells of a plot (a breadth-first ring from every plot cell).
  const near = new Uint8Array(N * N);
  let front: number[] = [];
  solid.forEach((v, c) => v && front.push(c));
  for (let step = 0; step < STREET && front.length; step++) {
    const next: number[] = [];
    for (const c of front) {
      const x = c % N, y = (c - x) / N;
      for (const [dx, dy] of STEPS) {
        const nx = x + dx, ny = y + dy, n = ny * N + nx;
        if (nx < 0 || ny < 0 || nx >= N || ny >= N || solid[n] || near[n]) continue;
        near[n] = 1;
        next.push(n);
      }
    }
    front = next;
  }
  const streets = largest(near);
  // Start from the street cells near the plot, each costing its distance from the plot's middle
  // (the plot's own gate is not on the plan).
  const [cx, cy] = own.map(at).reduce(([a, b], [x, y]) => [a + x / own.length, b + y / own.length], [0, 0]);
  const from: [number, number][] = [];
  for (let y = Math.max(0, Math.floor(cy) - START); y <= Math.min(N - 1, Math.floor(cy) + START); y++)
    for (let x = Math.max(0, Math.floor(cx) - START); x <= Math.min(N - 1, Math.floor(cx) + START); x++)
      if (streets[y * N + x]) from.push([y * N + x, Math.hypot(x + 0.5 - cx, y + 0.5 - cy)]);
  const dist = walk(streets, from);
  const out: Record<string, number> = {};
  for (const p of places) {
    const [px, py] = at([p.lng, p.lat]).map(Math.floor);
    let snap = Infinity, best = Infinity; // the street cell nearest the amenity, then the walk to it
    for (let y = Math.max(0, py - SNAP); y <= Math.min(N - 1, py + SNAP); y++)
      for (let x = Math.max(0, px - SNAP); x <= Math.min(N - 1, px + SNAP); x++) {
        const gap = Math.hypot(x - px, y - py);
        if (!streets[y * N + x] || gap >= snap) continue;
        snap = gap;
        best = dist[y * N + x] + gap;
      }
    if (best < Infinity && best * CELL < (out[p.kind] ?? Infinity)) out[p.kind] = Math.round(best * CELL);
  }
  return out;
}

export const REACH_M = HALF;
