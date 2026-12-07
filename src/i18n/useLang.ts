import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { LANGS, langFromParam, translator, type Lang } from "./i18n";

/** Current language from ?lang=, its translator and a setter that keeps other query params. */
export function useLang() {
  const [params, setParams] = useSearchParams();
  const lang: Lang = langFromParam(params.get("lang"));
  const t = useMemo(() => translator(lang), [lang]);
  const setLang = useCallback(
    (next: Lang) =>
      setParams(
        (prev) => {
          const copy = new URLSearchParams(prev);
          if (next === "en") copy.delete("lang");
          else copy.set("lang", next);
          return copy;
        },
        { replace: true },
      ),
    [setParams],
  );
  return { lang, t, setLang, ...LANGS[lang] };
}
