import type { Translate } from "@/i18n/i18n";

const CRORE = 10_000_000;
const LAKH = 100_000;

export const trim = (n: number): string => String(Number(n.toFixed(2)));

/** One amount the way Pakistani buyers read it: "PKR 1.25 crore", "PKR 45 lakh", "PKR 50,000". */
export function formatPkr(amount: number, t: Translate, locale: string): string {
  const currency = t("price.currency");
  if (amount >= CRORE) return `${currency} ${trim(amount / CRORE)} ${t("price.crore")}`;
  if (amount >= LAKH) return `${currency} ${trim(amount / LAKH)} ${t("price.lakh")}`;
  return `${currency} ${new Intl.NumberFormat(locale).format(amount)}`;
}
