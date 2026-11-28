import type { Step } from "@/content/site/types";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";
import RichText from "./RichText";

interface StepListProps {
  steps: Step[];
  /** Optional visual per step (same index), shown beside the step from lg up. */
  visuals?: (ReactNode | undefined)[];
  tone?: "light" | "dark";
  columns?: boolean;
}

const StepBody = ({ step, tone }: { step: Step; tone: "light" | "dark" }) => {
  const text = tone === "dark" ? "text-white/75" : "text-neutral-500";
  return (
    <>
      <h3 className={cn("text-[18px] font-semibold leading-[1.4]", tone === "dark" ? "text-white" : "text-neutral-900")}>
        {step.title}
      </h3>
      {step.body && (
        <p className={cn("mt-2 text-[15px] leading-[1.6]", text)}>
          <RichText text={step.body} />
        </p>
      )}
      {step.bullets && (
        <ul className={cn("mt-2 list-disc space-y-1.5 ps-5 text-[15px] leading-[1.6]", text)}>
          {step.bullets.map((b) => (
            <li key={b}>
              <RichText text={b} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

/** Numbered steps. With `columns`, steps sit side by side from md up; with visuals, each step pairs with a mock. */
export const StepList = ({ steps, visuals, tone = "light", columns }: StepListProps) => (
  <ol className={cn("grid gap-6", columns && "md:grid-cols-3 md:gap-8", visuals && "gap-12 md:gap-16")}>
    {steps.map((step, i) => (
      <li
        key={step.title}
        className={cn("flex gap-4", visuals?.[i] && "flex-col lg:grid lg:grid-cols-2 lg:items-center lg:gap-12")}
      >
        <div className="flex gap-4">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-100 text-[16px] font-semibold text-neutral-900"
          >
            {i + 1}
          </span>
          <div className="min-w-0 pt-1.5">
            <StepBody step={step} tone={tone} />
          </div>
        </div>
        {visuals?.[i] && <div className="min-w-0 md:ps-14 lg:ps-0">{visuals[i]}</div>}
      </li>
    ))}
  </ol>
);

export default StepList;
