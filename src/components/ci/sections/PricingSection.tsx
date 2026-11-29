import type { ReactNode } from "react";
import type { PricingContent, PricingPlan } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";

export interface PricingSectionProps {
  content: PricingContent;
  /** Art in the red band (PricingValueVisual). */
  bandVisual?: ReactNode;
}

const PlanCard = ({ plan, variant }: { plan: PricingPlan; variant: "conversation" | "evidence" }) => (
  <div
    className={`home-proof-card home-proof-card--${variant} bg-[#353848] text-white rounded-3xl p-6 md:p-10 flex flex-col gap-6 flex-1 overflow-hidden text-left`}
  >
    <div className="flex flex-col gap-2">
      <h3 className="text-2xl md:text-3xl font-semibold">{plan.name}</h3>
      <p className="text-white/70 text-base md:text-lg leading-relaxed lg:min-h-[3.25em]">{plan.line}</p>
    </div>
    <p className="flex items-baseline gap-2">
      <span className="text-3xl md:text-5xl font-[700]">{plan.price}</span>
      <span className="text-white/70 text-base md:text-lg">{plan.period}</span>
    </p>
    <ul className="flex flex-col gap-3">
      {plan.bullets.map((bullet) => (
        <li key={bullet} className="flex gap-3 text-white/80 text-base leading-relaxed">
          <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#CFE4BA]" aria-hidden="true" />
          {bullet}
        </li>
      ))}
    </ul>
  </div>
);

/**
 * Pricing in the Calls Insight ShowMeProof layout (CI has no pricing layout of its own): centred head, two dark
 * plan cards with no buttons, then the red band. The band CTA renders only when content sets it.
 */
export const PricingSection = ({ content, bandVisual }: PricingSectionProps) => (
  <section
    id="plans"
    className="home-proof-motion bg-white py-16 md:py-24 px-4 md:px-12 lg:px-24 flex flex-col items-center text-center overflow-hidden"
    data-reveal
  >
    <div className="home-proof-heading max-w-4xl">
      <p className="text-[#4F7D22] text-lg md:text-xl font-medium mb-3">{content.eyebrow}</p>
      <h2 className="text-gray-900 text-2xl md:text-4xl lg:text-5xl font-[700] leading-[1.15]">{content.title}</h2>
      <p className="mt-4 text-[#6A6969] text-base md:text-lg leading-relaxed">{content.description}</p>
    </div>

    <div className="mt-14 flex flex-col lg:flex-row gap-8 w-full max-w-6xl">
      <PlanCard plan={content.plans[0]} variant="conversation" />
      <PlanCard plan={content.plans[1]} variant="evidence" />
    </div>

    <div className="home-proof-conclusion bg-[#C8304E] text-white rounded-3xl p-8 md:p-12 mt-9 w-full max-w-6xl flex flex-col md:flex-row-reverse gap-8 items-center">
      <div className="flex-1 flex flex-col items-center md:items-start gap-3 text-center md:text-left">
        {content.band.lines.map((line) => (
          <p key={line} className="text-base md:text-lg leading-relaxed">
            {line}
          </p>
        ))}
        {content.band.cta && (
          <CiCta
            context={content.band.cta.context}
            label={content.band.cta.label}
            className="cta-button-large mt-4 inline-block !w-fit !bg-white !text-[#C62F4C]"
          />
        )}
      </div>
      {bandVisual && <div className="flex justify-center md:w-1/2">{bandVisual}</div>}
    </div>
  </section>
);

export default PricingSection;
