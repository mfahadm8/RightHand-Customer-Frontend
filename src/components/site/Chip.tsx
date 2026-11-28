import { cn } from "@/utils/cn";
import { statusLabels } from "@/content/site/common.en";
import type { FeatureStatus } from "@/content/site/types";
import type { ReactNode } from "react";

type ChipTone = "ready" | "soon" | "mint" | "light" | "dark" | "illustrative";

const toneClasses: Record<ChipTone, string> = {
  ready: "bg-secondary-500 text-neutral-900 border-secondary-500",
  soon: "bg-transparent text-neutral-500 border-neutral-150",
  mint: "bg-secondary-100 text-neutral-900 border-secondary-100",
  light: "bg-white text-neutral-800 border-neutral-100",
  dark: "bg-white/10 text-white border-white/20",
  illustrative: "bg-neutral-800 text-white border-neutral-800",
};

interface ChipProps {
  tone?: ChipTone;
  className?: string;
  children: ReactNode;
}

/** Small text chip. Status is always spelled out, never colour alone. */
export const Chip = ({ tone = "light", className, children }: ChipProps) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[12px] font-medium leading-[1.5]",
      toneClasses[tone],
      className,
    )}
  >
    {children}
  </span>
);

/** "Ready for pilot" (green filled) or "Coming soon" (grey outline). */
export const StatusChip = ({ status }: { status: FeatureStatus }) => (
  <Chip tone={status}>{statusLabels[status]}</Chip>
);

export const IllustrativeTag = ({ className }: { className?: string }) => (
  <Chip tone="illustrative" className={cn("px-2 text-[11px]", className)}>
    {statusLabels.illustrative}
  </Chip>
);

export default Chip;
