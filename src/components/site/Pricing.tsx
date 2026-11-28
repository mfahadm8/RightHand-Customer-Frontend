import { cta } from "@/content/site/common.en";
import { pricing, type Plan } from "@/content/site/pricing.en";
import { Check, ShieldCheck } from "lucide-react";
import { Chip } from "./Chip";
import { CtaButton } from "./CtaButton";
import Section from "./Section";

/** One plan card with its own CTA. */
export const PricingCard = ({ plan }: { plan: Plan }) => (
  <article className="flex flex-col rounded-xl bg-white p-6 shadow-md md:p-8">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h3 className="h4">{plan.name}</h3>
      {plan.badge && <Chip tone="mint">{plan.badge}</Chip>}
    </div>
    <p className="mt-4">
      <span className="text-[32px] font-bold leading-none tracking-[-0.5px] text-neutral-900">{plan.price}</span>{" "}
      <span className="text-[15px] text-neutral-500">{plan.period}</span>
    </p>
    <p className="mt-3 text-[15px] leading-[1.55] text-neutral-500">{plan.line}</p>
    <ul className="mb-8 mt-5 space-y-2.5">
      {plan.bullets.map((b) => (
        <li key={b} className="flex gap-2.5 text-[15px] leading-[1.5] text-neutral-800">
          <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-500" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
    <div className="mt-auto">
      <CtaButton context={plan.context} label={cta.planLabel} />
    </div>
  </article>
);

/** The 3x promise, mint border. */
export const PromiseBox = () => (
  <aside aria-labelledby="promise-title" className="rounded-xl border-2 border-secondary-100 bg-white p-6 md:p-8">
    <div className="flex items-center gap-3">
      <ShieldCheck aria-hidden="true" className="h-6 w-6 shrink-0 text-secondary-500" />
      <h3 id="promise-title" className="h4">
        {pricing.promise.title}
      </h3>
    </div>
    <p className="mt-3 text-[16px] font-medium leading-[1.6] text-neutral-900">{pricing.promise.body}</p>
    <p className="mt-3 text-[13px] leading-[1.6] text-neutral-500">{pricing.promise.howWeCount}</p>
    <p className="mt-3 text-[13px] font-medium text-neutral-700">{pricing.promise.payment}</p>
  </aside>
);

/** Pricing block (spec 5.1): heading, two plans, the chip strip and the promise. */
export const PricingBlock = ({ id = "pricing", tone = "muted" }: { id?: string; tone?: "light" | "muted" }) => (
  <Section id={id} tone={tone} title={pricing.title} sub={pricing.sub}>
    <div className="grid gap-5 md:grid-cols-2">
      {pricing.plans.map((plan) => (
        <PricingCard key={plan.name} plan={plan} />
      ))}
    </div>
    <ul className="mt-6 flex flex-wrap gap-2">
      {pricing.strip.map((item) => (
        <li key={item}>
          <Chip tone="light" className="rounded-lg px-3 py-1.5 text-[13px]">
            {item}
          </Chip>
        </li>
      ))}
    </ul>
    <div className="mt-6">
      <PromiseBox />
    </div>
  </Section>
);

export default PricingBlock;
