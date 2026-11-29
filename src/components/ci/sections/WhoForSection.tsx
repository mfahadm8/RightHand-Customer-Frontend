import shieldVector from "@/assets/ci/images/1_437.svg";
import shieldPattern from "@/assets/ci/images/1_438.svg";
import personalInfoIcon from "@/assets/ci/images/1_459.svg";
import coverageIcon from "@/assets/ci/images/1_465.svg";
import guidanceIcon from "@/assets/ci/images/1_472.svg";
import type { WhoForContent, WhoForIcon } from "@/content/site/v2/types";

const ICONS: Record<WhoForIcon, string> = { personal: personalInfoIcon, guidance: guidanceIcon, coverage: coverageIcon };

export interface WhoForSectionProps {
  content: WhoForContent;
  id?: string;
}

/** Ported from Calls Insight home/components/PeaceOfMind (dark, 3 scrolling cards; classes unchanged). */
export const WhoForSection = ({ content, id = "peace-of-mind" }: WhoForSectionProps) => (
  <section id={id} className="peace-of-mind-section home-industry-motion" data-reveal>
    <div className="peace-of-mind-container">
      <div className="peace-of-mind-content">
        <div className="shield-bg" aria-hidden="true">
          <img src={shieldVector} alt="" className="shield-vector" />
          <img src={shieldPattern} alt="" className="shield-pattern" />
        </div>
        <p className="section-subtitle">{content.eyebrow}</p>
        <h2 className="section-title">{content.title}</h2>
        <p className="section-description">{content.description}</p>
      </div>
      <div className="peace-of-mind-cards" tabIndex={0} role="region" aria-label={content.title}>
        {content.cards.map((card) => (
          <div key={card.title} className="feature-card home-industry-card" data-reveal>
            <div className="feature-icon-wrapper">
              <img src={ICONS[card.icon]} alt="" />
            </div>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhoForSection;
