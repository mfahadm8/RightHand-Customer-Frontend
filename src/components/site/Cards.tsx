import type { Feature, FeatureStatus, TitledText } from "@/content/site/types";
import { cn } from "@/utils/cn";
import { AlertTriangle, Check, X } from "lucide-react";
import { StatusChip } from "./Chip";
import RichText from "./RichText";

/** Problem card with a rose "loss" icon (rose is never a CTA colour). */
export const ProblemCard = ({ item }: { item: TitledText }) => (
  <article className="rounded-xl bg-white p-5 shadow-sm md:p-6">
    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-status-red-10">
      <AlertTriangle aria-hidden="true" className="h-5 w-5 text-primary-500" />
    </span>
    <h3 className="h5 mb-2">
      <strong>{item.title}</strong>
    </h3>
    <p className="text-[15px] leading-[1.6] text-neutral-500">{item.body}</p>
  </article>
);

/** Feature card: name, one line and a status chip (or no chip for people-run service items). */
export const FeatureCard = ({ feature, status }: { feature: Feature; status?: FeatureStatus }) => (
  <li className={cn("flex flex-col gap-2 rounded-xl p-4 md:p-5", status === "soon" ? "border border-neutral-100 bg-neutral-50" : "bg-white shadow-sm")}>
    <div className="flex flex-wrap items-start justify-between gap-2">
      <h4 className="h6">{feature.name}</h4>
      {status && <StatusChip status={status} />}
    </div>
    <p className="text-[14px] leading-[1.55] text-neutral-500">
      <RichText text={feature.line} />
    </p>
  </li>
);

interface IconListProps {
  items: string[];
  tone?: "light" | "dark";
  className?: string;
}

/** Check-marked list for guardrails and promises. */
export const GuardrailList = ({ items, tone = "light", className }: IconListProps) => (
  <ul className={cn("grid gap-3 md:grid-cols-2", className)}>
    {items.map((item) => (
      <li
        key={item}
        className={cn(
          "flex gap-3 rounded-lg p-4 text-[15px] leading-[1.55]",
          tone === "dark" ? "bg-white/5 text-white/90" : "bg-white text-neutral-800 shadow-sm",
        )}
      >
        <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-500" />
        <span>
          <RichText text={item} />
        </span>
      </li>
    ))}
  </ul>
);

/** "Never" list with rose cross icons. */
export const NeverList = ({ items, tone = "light", className }: IconListProps) => (
  <ul className={cn("grid gap-2 sm:grid-cols-2", className)}>
    {items.map((item) => (
      <li
        key={item}
        className={cn("flex gap-3 py-1.5 text-[15px] leading-[1.55]", tone === "dark" ? "text-white/90" : "text-neutral-800")}
      >
        <X aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

/** Simple titled cards in a grid (managed-by-people, on-your-phone, chat owners). */
export const InfoCard = ({ item, tone = "light" }: { item: TitledText; tone?: "light" | "dark" }) => (
  <article className={cn("rounded-xl p-5 md:p-6", tone === "dark" ? "bg-white/5" : "bg-white shadow-sm")}>
    <h3 className={cn("mb-2", tone === "dark" ? "h5-light" : "h5")}>{item.title}</h3>
    <p className={cn("text-[15px] leading-[1.6]", tone === "dark" ? "text-white/75" : "text-neutral-500")}>
      <RichText text={item.body} />
    </p>
  </article>
);
