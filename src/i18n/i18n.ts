import { en, type StringKey, type Strings } from "./strings.en";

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

/** English ships with the app; Roman Urdu loads the first time a page asks for it, so an English
 * page does not carry it (about 2.4 KB gzip of the 150 KB budget). */
const loaded: Partial<Record<Lang, Strings>> = { en };
export const hasStrings = (lang: Lang) => lang in loaded;
export const loadStrings = (lang: Lang): Promise<void> =>
  lang in loaded ? Promise.resolve() : import("./strings.ur-Latn").then((m) => void (loaded[lang] = m.urLatn));

/** Reads ?lang=; anything unknown falls back to English. */
export const langFromParam = (value: string | null): Lang =>
  value === "ur-Latn" || value === "roman" ? "ur-Latn" : "en";

export type Translate = (key: StringKey, vars?: Record<string, string | number>) => string;

/** English until the language's strings have loaded (`loadStrings`). */
export const translator = (lang: Lang): Translate => (key, vars) => {
  const template = (loaded[lang] ?? en)[key];
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
};
