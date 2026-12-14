import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { hasStrings, LANGS, langFromParam, loadStrings, translator, type Lang } from "./i18n";

/** Current language from ?lang=, its translator and a setter that keeps other query params. */
export function useLang() {
  const [params, setParams] = useSearchParams();
  const lang: Lang = langFromParam(params.get("lang"));
  const [, loaded] = useState(0);
  const ready = hasStrings(lang);
  useEffect(() => void (ready || loadStrings(lang).then(() => loaded((n) => n + 1), () => {})), [lang, ready]);
  const t = useMemo(() => translator(ready ? lang : "en"), [lang, ready]);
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
