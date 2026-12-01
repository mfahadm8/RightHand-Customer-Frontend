import type { Lang } from "@/i18n/i18n";

interface LanguageSwitchProps {
  lang: Lang;
  label: string;
  ariaLabel: string;
  onChange: (next: Lang) => void;
}

/** Toggles English and Roman Urdu. 44 px tall touch target. */
const LanguageSwitch = ({ lang, label, ariaLabel, onChange }: LanguageSwitchProps) => (
  <button
    type="button"
    onClick={() => onChange(lang === "en" ? "ur-Latn" : "en")}
    aria-label={ariaLabel}
    data-testid="lang-switch"
    className="min-h-11 rounded-lg bg-white px-4 text-sm text-neutral-900 shadow-sm hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-800"
  >
    {label}
  </button>
);

export default LanguageSwitch;
