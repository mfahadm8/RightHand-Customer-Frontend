import { useId, type CSSProperties } from "react";
import { useScrollReveal } from "../useScrollReveal";
import { armedClass, useArmed } from "./useArmed";
import "./PricingValueVisual.css";

export interface PricingValueVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width and keeps its own aspect. */
  className?: string;
}

const COVERED = [
  { label: "WhatsApp (Meta) message costs", value: "On us" },
  { label: "Servers and AI", value: "On us" },
  { label: "Credit card", value: "Not needed" },
  { label: "Lock-in", value: "None" },
] as const;

/**
 * PricingValueVisual: what the monthly fee covers, as a white receipt card on the red band.
 *
 * What it shows (product-facts.md section 4, pricing and what is included): a dark "Solo plan" pill, four covered rows with green checks
 * (Meta/WhatsApp costs on us, servers and AI on us, no credit card, no lock-in), then the bill: first month PKR 5,000,
 * from month 2 PKR 15,000 / month, and a footnote that Office is PKR 25,000 / month on the same terms.
 * These are the published prices, not mock data, so the card carries no "Illustrative" tag.
 * Where it is used: Home and Onboarding PricingSection `bandVisual` (red band, beside the one CTA).
 *
 * Motion: a calm one-shot in the CI ShowMeProof receipt language (pill-in, row-in, scorecard-in, number-in,
 * check-chip curves from HomeMotion.css). It starts when its own [data-reveal] stage gets .is-visible from
 * useScrollReveal (scoped to this instance), the whole pass under 1.2 s. Hidden start states apply only under
 * .rh-armed (useArmed), so SSR, no-JS and reduced motion show the final frame.
 */
export const PricingValueVisual = ({ className = "" }: PricingValueVisualProps) => {
  const id = useId();
  const armed = useArmed();
  useScrollReveal(`[data-rh-pricing-value="${id}"]`);

  return (
    <figure
      className={`rh-pricing-value${armedClass(armed)} ${className}`}
      data-rh-pricing-value={id}
      aria-label="What the Solo plan covers: all WhatsApp (Meta), server and AI costs are on Varcaz, no credit card and no lock-in. First month PKR 5,000, then PKR 15,000 a month. Office plan PKR 25,000 a month on the same terms."
    >
      <div className="rh-pricing-value-stage" data-reveal aria-hidden="true">
        <div className="rh-pricing-value-card">
          <div className="rh-pricing-value-head">
            <span className="rh-pricing-value-pill">Solo plan</span>
            <p className="rh-pricing-value-title">What your monthly fee covers</p>
          </div>

          <ul className="rh-pricing-value-rows">
            {COVERED.map((row, index) => (
              <li
                key={row.label}
                className="rh-pricing-value-row"
                style={{ "--rh-pv-i": index } as CSSProperties}
              >
                <span className="rh-pricing-value-check">
                  <svg viewBox="0 0 16 16" width="10" height="10">
                    <path d="M3.5 8.4 6.6 11.3 12.5 4.9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="rh-pricing-value-label">{row.label}</span>
                <span className="rh-pricing-value-value">{row.value}</span>
              </li>
            ))}
          </ul>

          <div className="rh-pricing-value-bill">
            <div className="rh-pricing-value-first">
              <span className="rh-pricing-value-first-label">First month</span>
              <span className="rh-pricing-value-first-amount">PKR 5,000</span>
            </div>
            <div className="rh-pricing-value-then">
              <span>From month 2</span>
              <strong>
                PKR 15,000 <small>/ month</small>
              </strong>
            </div>
          </div>

          <p className="rh-pricing-value-foot">Office plan: PKR 25,000 / month, same terms.</p>
        </div>
      </div>
    </figure>
  );
};

export default PricingValueVisual;
