/** Spec 0053: find a society by name or city; a live one opens its map. Used on the all-societies
 * map and, from a society's title, to switch society (Fahad 2026-12-15). */
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import { findSocieties, type Society } from "./societies";

interface Props {
  list: Society[];
  t: Translate;
  onOpen: (id: string) => void;
  /** List every society before anything is typed (the switcher); otherwise only matches. */
  all?: boolean;
}

export default function SocietyFinder({ list, t, onOpen, all = false }: Props) {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => (all || query.trim() ? findSocieties(list, query) : []), [list, query, all]);
  return (
    <>
      <label className="flex h-12 items-center gap-2 rounded-xl bg-white px-3 shadow">
        <Search aria-hidden="true" className="h-5 w-5 text-neutral-500" />
        <span className="sr-only">{t("map.findSociety")}</span>
        <input value={query} onChange={(e) => setQuery(e.target.value)} inputMode="search" placeholder={t("map.findSociety")} autoFocus={all}
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none" data-testid="society-search" />
      </label>
      {(all || query.trim()) && (
        <ul className="max-h-64 overflow-y-auto rounded-xl bg-white shadow" data-testid="society-hits">
          {hits.length === 0 && <li className="px-3 py-3 text-sm text-neutral-500">{t("map.noSociety")}</li>}
          {hits.map((s) => (
            <li key={s.id}>
              <button type="button" disabled={!s.live} onClick={() => onOpen(s.id)}
                className="flex min-h-11 w-full items-center justify-between gap-2 px-3 text-start text-sm disabled:text-neutral-400">
                <span className="font-bold">{s.name}</span>
                <span className="text-neutral-500">{s.live ? s.city : t("map.soon")}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
