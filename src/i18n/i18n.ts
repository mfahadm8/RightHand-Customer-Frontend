import type { StringKey, Strings } from "./strings.en";

export type Lang = "en" | "ur-Latn";

interface LangMeta {
  /** Text direction. Roman Urdu is Latin script (ltr); an Urdu locale would be rtl. */
  dir: "ltr" | "rtl";
  /** Locale used for dates and numbers. */
  locale: string;
}

export const LANGS: Record<Lang, LangMeta> = {
  en: { dir: "ltr", locale: "en-PK" },
  "ur-Latn": { dir: "ltr", locale: "en-PK" },
};

/**
 * Each language is its own chunks, loaded the first time a page asks for it (main.tsx waits for
 * the page's language before the first render). So a page carries one language, never both.
 * A map page loads only `core` (what it shows before a tap, under 1 KB gzip of the 150 KB budget);
 * the rest (about 3 KB gzip) comes with the first chunk that needs it (`withStrings`).
 */
type Part = "core" | "rest";
const sources: Record<Lang, Record<Part, () => Promise<Partial<Strings>>>> = {
  en: { core: () => import("./core.en").then((m) => m.coreEn), rest: () => import("./strings.en").then((m) => m.en) },
  "ur-Latn": { core: () => import("./core.ur-Latn").then((m) => m.coreUrLatn), rest: () => import("./strings.ur-Latn").then((m) => m.urLatn) },
};
const loaded: Partial<Record<Lang, Partial<Strings>>> = {};
const done = new Set<string>();
let parts: Part[] = ["core", "rest"];
const loadPart = (lang: Lang, part: Part) => done.has(`${lang} ${part}`) ? Promise.resolve()
  : sources[lang][part]().then((table) => void (loaded[lang] = { ...loaded[lang], ...table }, done.add(`${lang} ${part}`)));
/** Ready to render: at least the language's core strings are in. */
export const hasStrings = (lang: Lang) => done.has(`${lang} core`);
/** The language's strings; `coreOnly` (a map page's first load) leaves the rest for `withStrings`. */
export const loadStrings = (lang: Lang, coreOnly = false): Promise<void> => {
  if (coreOnly) parts = ["core"];
  return Promise.all(parts.map((p) => loadPart(lang, p))).then(() => {});
};
/** A lazy chunk that may show any string: it resolves once every language in use has all its strings. */
export const withStrings = <T,>(chunk: () => Promise<T>) => () => {
  parts = ["core", "rest"];
  return Promise.all([chunk(), ...(Object.keys(loaded) as Lang[]).map((l) => loadStrings(l))]).then(([m]) => m);
};

/** Reads ?lang=; anything unknown falls back to English. */
export const langFromParam = (value: string | null): Lang =>
  value === "ur-Latn" || value === "roman" ? "ur-Latn" : "en";

export type Translate = (key: StringKey, vars?: Record<string, string | number>) => string;

/** Until the language's strings have loaded (`loadStrings`), a language that has; the key as a last resort. */
export const translator = (lang: Lang): Translate => (key, vars) => {
  const template = loaded[lang]?.[key] ?? loaded.en?.[key] ?? loaded["ur-Latn"]?.[key] ?? key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
};
