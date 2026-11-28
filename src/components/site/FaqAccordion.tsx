import type { FaqItem } from "@/content/site/types";
import { ChevronDown } from "lucide-react";

/** FAQ on native <details>; the first item starts open. Works without JavaScript. */
export const FaqAccordion = ({ items }: { items: FaqItem[] }) => (
  <div className="divide-y divide-neutral-100 rounded-xl bg-white shadow-sm">
    {items.map((item, i) => (
      <details key={item.q} open={i === 0} className="group px-5 md:px-6">
        <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-semibold leading-[1.4] text-neutral-900 [&::-webkit-details-marker]:hidden">
          <span>{item.q}</span>
          <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-neutral-500 transition-transform group-open:rotate-180" />
        </summary>
        <p className="pb-5 text-[15px] leading-[1.6] text-neutral-500">{item.a}</p>
      </details>
    ))}
  </div>
);

export default FaqAccordion;
