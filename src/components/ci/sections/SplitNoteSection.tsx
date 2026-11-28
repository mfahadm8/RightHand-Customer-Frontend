import type { ReactNode } from "react";
import personShieldBg from "@/assets/ci/security/image-9.png";
import type { SplitNoteContent } from "@/content/site/v2/types";

export interface SplitNoteSectionProps {
  content: SplitNoteContent;
  /** Right column (desktop only in CI). Defaults to the CI placeholder photo. */
  visual?: ReactNode;
  id?: string;
}

/** Ported from Calls Insight security/components/CTAActivate (copy left, image right, no button; classes unchanged). */
export const SplitNoteSection = ({ content, visual, id = "cta-activate" }: SplitNoteSectionProps) => (
  <section id={id} className="sec-cta-activate-section">
    <div className="sec-cta-activate-container">
      <div className="sec-cta-activate-content">
        <p className="sec-cta-activate-subtitle">{content.eyebrow}</p>
        <h2 className="sec-cta-activate-title">{content.title}</h2>
        <p className="sec-cta-activate-description">{content.description}</p>
      </div>
      <div className="sec-cta-activate-image-wrapper md:block hidden">
        {visual ?? <img src={personShieldBg} alt={content.imageAlt} className="w-fit px-10 h-auto" loading="lazy" />}
      </div>
    </div>
  </section>
);

export default SplitNoteSection;
