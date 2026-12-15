/** Spec 0036: what a share picture says, from the plot link snapshot alone (and the demand the
 * portal or sheet passed in the link's fragment). Pure, so every rule here is tested. */
import type { Translate } from "@/i18n/i18n";
import type { StringKey } from "@/i18n/strings.en";
import { formatPkr } from "@/pages/listing/format";
import type { PlotSnapshot } from "../plotData";
import { km } from "../societyMap";
import type { Line } from "./draw";

export type Mark = "paid" | "founding" | "free";
const NEAR = ["mosque", "park", "school"] as const;

/** `#make&d=12500000`: the listing's demand in PKR, if the portal passed one. Never typed here. */
export function demandOf(hash: string): number | null {
  const m = /^#make(?:&|$)(?:.*&)?d=(\d{1,12})(?:&|$)/.exec(hash);
  return m ? Number(m[1]) : null;
}

export const isMaking = (hash: string) => /^#make(&|$)/.test(hash);

/** Who the pictures name: the dealer on the link (Gold), else a Free dealer's own (spec 0055). */
const dealerOf = (plot: PlotSnapshot) => plot.business ?? plot.picture ?? null;

/** Older snapshots have no mark: a dealer on them is treated as founding (the RightHand line shows). */
export const markOf = (plot: PlotSnapshot): Mark => (!dealerOf(plot) ? "free" : plot.mark === "paid" ? "paid" : "founding");

const blockName = (b: string, t: Translate) =>
  b.length <= 2 ? t("plot.make.block", { b }) : t("plot.make.blockNamed", { b: `${b[0]}${b.slice(1).toLowerCase()}` });

/** `today` dates the demand: a picture lives on in Status and Facebook after the price changes. */
export function captionLines(plot: PlotSnapshot, near: Record<string, number>, demand: number | null, t: Translate, locale: string, today = new Date()): Line[] {
  const mark = markOf(plot);
  const kind = plot.features.includes("corner") ? `, ${t("plot.feature.corner").toLowerCase()}` : "";
  const lines: Line[] = [
    { text: `${plot.society} · ${blockName(plot.block, t)}`, weight: 700, scale: 1 },
    { text: `${t("plot.make.plot", { no: plot.plot_no })}${plot.size ? ` · ${plot.size}` : ""}${kind}`, weight: 500, scale: 0.9 },
  ];
  const close = NEAR.filter((k) => near[k] != null).map((k) => t(`plot.make.near.${k}` as StringKey, { km: km(near[k]) }));
  if (close.length) lines.push({ text: `${close.join(" · ")} ${t("plot.make.byRoad")}`, weight: 400, scale: 0.8, colour: "#e8e8e8" });
  const dealer = dealerOf(plot);
  if (mark !== "free" && dealer) {
    if (demand) lines.push({ text: t("plot.make.demand", { amount: formatPkr(demand, t, locale), month: today.toLocaleDateString(locale, { month: "short", year: "numeric" }) }), weight: 700, scale: 0.85, colour: "#9be36d" });
    lines.push({ text: `${dealer.name}  ${dealer.phone_display}`, weight: 700, scale: 1.1 });
  }
  return lines;
}

/** The RightHand line: none on a paid plan (Fahad, 2026-12-10). */
export const brandText = (mark: Mark, t: Translate) => (mark === "paid" ? null : t(mark === "founding" ? "plot.make.founding" : "plot.make.mapBy"));
