import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { CostBarsContent } from "@/content/site/v2/types";

export interface CostBarsSectionProps {
  content: CostBarsContent;
  id?: string;
}

/**
 * Layout of Calls Insight security/components/Threatscape (dark card, header, info box, glowing highlight). RH:
 * the CI masked-figure art and the rising bar chart are gone. The masked face cast the other dealer as a villain,
 * and rising bars with no unit read as invented data. The steps (content.bars labels, values ignored) now render
 * as a plain timeline that ends on the lost buyer. Styles: .rh-cost-* in src/styles/ci/rh/02-righthand.css.
 */
export const CostBarsSection = ({ content, id = "cost" }: CostBarsSectionProps) => {
  const timelineRef = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const node = timelineRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      setOn(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px 10% 0px" },
    );
    observer.observe(node);
    // Never leave the steps faint: reveal after 2s even if the observer has not fired.
    const fallback = window.setTimeout(() => setOn(true), 2000);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section id={id} className="sec-threatscape-section">
      <div className="sec-threatscape-container">
        <div className="sec-threatscape-header">
          <p className="sec-threatscape-subtitle">{content.eyebrow}</p>
          <h2 className="sec-threatscape-title">{content.title}</h2>
          <p className="sec-threatscape-description">{content.description}</p>
        </div>

        <div className="sec-threatscape-chart-area">
          <div className="sec-info-box">
            <p>{content.infoBox}</p>
          </div>

          <ol
            ref={timelineRef}
            className={`rh-cost-timeline${on ? " is-on" : ""}`}
            style={{ "--rh-cost-steps": content.bars.length } as CSSProperties}
            aria-label={content.chartLabel}
          >
            {content.bars.map((bar, index) => (
              <li key={bar.label} className="rh-cost-step" style={{ "--rh-step": index } as CSSProperties}>
                <span className="rh-cost-dot" aria-hidden="true" />
                <span>{bar.label}</span>
              </li>
            ))}
          </ol>

          <div className="sec-stats-highlight">
            <div className="sec-stats-number-container">
              <p>{content.highlight.kicker}</p>
              <h3 className="sec-countdown-number">{content.highlight.text}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostBarsSection;
