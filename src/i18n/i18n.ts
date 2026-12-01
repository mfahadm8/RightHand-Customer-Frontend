import { en, type StringKey, type Strings } from "./strings.en";
import { urLatn } from "./strings.ur-Latn";

export type Lang = "en" | "ur-Latn";

interface LangMeta {
  strings: Strings;
  /** Text direction. Roman Urdu is Latin script (ltr); an Urdu locale would be rtl. */
  dir: "ltr" | "rtl";
  /** Locale used for dates and numbers. */
  locale: string;
}

export const LANGS: Record<Lang, LangMeta> = {
  en: { strings: en, dir: "ltr", locale: "en-PK" },
  "ur-Latn": { strings: urLatn, dir: "ltr", locale: "en-PK" },
};

/** Reads ?lang=; anything unknown falls back to English. */
export const langFromParam = (value: string | null): Lang =>
  value === "ur-Latn" || value === "roman" ? "ur-Latn" : "en";

export type Translate = (key: StringKey, vars?: Record<string, string | number>) => string;

export const translator = (lang: Lang): Translate => (key, vars) => {
  const template = LANGS[lang].strings[key];
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
};
