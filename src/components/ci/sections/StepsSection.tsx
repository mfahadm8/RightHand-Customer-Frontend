import { Fragment, useState, type ReactNode } from "react";
import type { StepsContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";
import "./StepsSection.css";

export interface StepsSectionProps {
  content: StepsContent;
  /** Detail-panel visual per step (index-aligned). Missing entries show the CI placeholder panel. */
  stepVisuals?: ReactNode[];
  id?: string;
}

/**
 * Ported from Calls Insight home/components/Pricing (despite its name, a clickable step list; classes unchanged).
 * Steps are buttons (CI used clickable divs). The detail panel is keyed on the active step so it re-animates.
 */
export const StepsSection = ({ content, stepVisuals = [], id = "pricing" }: StepsSectionProps) => {
  const [activeStep, setActiveStep] = useState<number>(content.defaultStep);
  const steps = content.steps.map((step, index) => ({ ...step, number: index + 1 }));
  const active = steps[activeStep - 1] ?? steps[0];
  const visual = stepVisuals[active.number - 1];

  return (
    <section id={id} className="pricing-section home-pricing-motion" data-reveal>
      <div className="pricing-container">
        <div className="pricing-header">
          <p className="section-subtitle">{content.eyebrow}</p>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-description">{content.description}</p>
        </div>

        <div className="pricing-content">
          <div className="pricing-steps">
            {steps.map((step, index) => (
              <Fragment key={step.number}>
                <button
                  type="button"
                  className={`pricing-step w-full bg-transparent text-left ${activeStep === step.number ? "active-step" : ""}`}
                  aria-pressed={activeStep === step.number}
                  onClick={() => setActiveStep(step.number)}
                >
                  <span className="pricing-step-title">{step.title}</span>
                  <span className="pricing-step-number">{step.number}</span>
                </button>
                {activeStep !== step.number && index < steps.length - 1 && <div className="pricing-step-divider"></div>}
                {activeStep === step.number && <div className=" active"></div>}
              </Fragment>
            ))}
          </div>

          <div className="pricing-details home-pricing-details" key={activeStep} aria-live="polite">
            <div className={`pricing-image-placeholder${visual ? " rh-steps-visual" : ""}`}>{visual}</div>
            <p className="pricing-details-description">{active.body}</p>
            {content.cta && <CiCta context={content.cta.context} label={content.cta.label} className="plan-button" />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
