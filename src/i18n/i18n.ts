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
 * Each language is its own chunk, loaded the first time a page asks for it (main.tsx waits for
 * the page's language before the first render). So a page carries one language, never both
 * (about 3 KB gzip each of the 150 KB budget).
 */
const sources: Record<Lang, () => Promise<Strings>> = {
  en: () => import("./strings.en").then((m) => m.en),
  "ur-Latn": () => import("./strings.ur-Latn").then((m) => m.urLatn),
};
const loaded: Partial<Record<Lang, Strings>> = {};
export const hasStrings = (lang: Lang) => lang in loaded;
export const loadStrings = (lang: Lang): Promise<void> =>
  lang in loaded ? Promise.resolve() : sources[lang]().then((table) => void (loaded[lang] = table));

/** Reads ?lang=; anything unknown falls back to English. */
export const langFromParam = (value: string | null): Lang =>
  value === "ur-Latn" || value === "roman" ? "ur-Latn" : "en";

export type Translate = (key: StringKey, vars?: Record<string, string | number>) => string;

/** Until the language's strings have loaded (`loadStrings`), a language that has; the key as a last resort. */
export const translator = (lang: Lang): Translate => (key, vars) => {
  const template = (loaded[lang] ?? loaded.en ?? loaded["ur-Latn"])?.[key] ?? key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
};
