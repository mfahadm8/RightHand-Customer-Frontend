/**
 * Plot-number search over the static search shards (spec 0037, backend), the same as righthand.pk (website plotSearch.ts). A shard row is
 * {c: code, n: number, b: block, s: society, f: facts}. The query "exec 36" or "c-36" splits into
 * a plot number and words that narrow by block or society. Pure functions, no fetching here.
 */
export interface PlotRow {
  c: string;
  n: string;
  b: string;
  s: string;
  f: string[];
  /** Plot centre [lat, lng], for Share and Directions. */
  ll?: [number, number];
  /** The society's map index (`/m/<society>/map.json`), for the plot picture. */
  m?: string;
}

const norm = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Plot numbers compared without case or separators: "99-A", "99a" and "99 A" are one number. */
const key = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** The number the user typed (last token with a digit), the other words, and a letter suffix
 * right after it ("99 a" may mean plot 99-A or plot 99 in block A, so both are tried). */
export const parseQuery = (query: string) => {
  const tokens = norm(query.replace(/([a-z])(\d)/gi, "$1 $2")).split(" ").filter(Boolean);
  const numberAt = tokens.map((t) => /\d/.test(t)).lastIndexOf(true);
  const number = numberAt >= 0 ? key(tokens[numberAt]) : "";
  const next = tokens[numberAt + 1] ?? "";
  const suffix = numberAt >= 0 && /^[a-z]{1,2}$/.test(next) ? next : "";
  return { number, suffix, words: tokens.filter((_, i) => i !== numberAt) };
};

/** Shard key the backend uses: the first two characters of the normalised number. */
export const shardOf = (number: string) => number.slice(0, 2);

const fits = (word: string, row: PlotRow) =>
  norm(`${row.b} ${row.s}`).split(" ").some((part) => part.startsWith(word));

/** Exact number first, then prefix matches; nearest society first, then by number. */
export const search = (rows: PlotRow[], query: string, nearest = "", limit = 10) => {
  const { number, suffix, words } = parseQuery(query);
  if (!number) return [];
  const rest = words.filter((w) => w !== suffix);
  const lettered = (r: PlotRow) => suffix !== "" && key(r.n).startsWith(number + suffix) && rest.every((w) => fits(w, r));
  // 99-A (exact typed suffix) > 99 > 99-A, 99-B (letters after the number) > 990, 9901.
  const rank = (r: PlotRow) => {
    const k = key(r.n);
    return suffix && k === number + suffix ? 3 : k === number ? 2 : /^[a-z]+$/.test(k.slice(number.length)) ? 1 : 0;
  };
  return rows
    .filter((r) => lettered(r) || (key(r.n).startsWith(number) && words.every((w) => fits(w, r))))
    .sort(
      (a, z) =>
        rank(z) - rank(a) ||
        Number(z.s === nearest) - Number(a.s === nearest) ||
        key(a.n).length - key(z.n).length ||
        a.c.localeCompare(z.c),
    )
    .slice(0, limit);
};
