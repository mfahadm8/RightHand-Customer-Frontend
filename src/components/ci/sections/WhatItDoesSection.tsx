import type { ReactNode } from "react";
import guidanceOrbitOuter from "@/assets/ci/images/guidance-orbit-outer-complete.svg";
import guidanceOrbitInner from "@/assets/ci/images/1_589.svg";
import bookIcon from "@/assets/ci/images/1_595.svg";
import guidanceNodeLarge from "@/assets/ci/images/1_596.svg";
import guidanceNodeSmall from "@/assets/ci/images/1_597.svg";
import type { WhatItDoesContent } from "@/content/site/v2/types";
import { RhPhotoCard } from "../RhPhotoCard";
import { RightHandMark } from "../RightHandMark";
import { TypewriterText } from "../TypewriterText";

export interface WhatItDoesSectionProps {
  content: WhatItDoesContent;
  /** Media slot of the "outcome" card (CI left an empty video thumbnail there). */
  outcomeVisual?: ReactNode;
  /** Replaces the CI orbit art in the "compare" card. Default keeps the CI orbit art with a RightHand hot-list card. */
  compareVisual?: ReactNode;
}

/** The real buttons on RightHand's stock check ("Still 1.5 cr? [Haan] [Rate badla] [Bik gaya]"). */
const ASK_BUTTONS = ["Haan", "Rate badla", "Bik gaya"] as const;

/** Ported from Calls Insight home/components/UnlockInsights (classes unchanged). */
export const WhatItDoesSection = ({ content, outcomeVisual, compareVisual }: WhatItDoesSectionProps) => (
  <section id="unlock-insights" className="unlock-insights-section unlock-motion" data-reveal>
    <div className="unlock-insights-header pb-16">
      <p className="section-subtitle-green">{content.eyebrow}</p>
      <h2 className="section-title-dark">{content.title}</h2>
      <p className="section-description-dark">{content.description}</p>
    </div>
    <div className="unlock-insights-body pb-12 pt-16 md:pt-20 ">
      <div className="ai-logo-top" aria-hidden="true">
        <div className="ai-logo-circle">
          <RightHandMark />
        </div>
      </div>
      <div className="insights-container">
        <div className="insights-column left">
          <div className="insight-card unlock-card unlock-card--outcome">
            <h3>{content.outcome.title}</h3>
            <p>{content.outcome.body}</p>
            <div className="video-thumbnail">{outcomeVisual}</div>
          </div>
          <div className="insight-card unlock-card unlock-card--repeat">
            <h3>{content.repeat.title}</h3>
            <p>{content.repeat.body}</p>
            <div className="chat-demo space-y-3.5">
              <div className="chat-bubble-demo agent-bubble">
                <div className="agent-avatar-demo">
                  <RightHandMark />
                </div>
                <p>
                  <TypewriterText text={content.repeat.chat.assistant} />
                </p>
              </div>
              {/* The dealer's one-tap reply: the product's three stock-check buttons, the tapped one filled. */}
              <div className="chat-bubble-demo user-bubble !items-center !py-3">
                <ul className="flex flex-wrap gap-2" aria-label="One-tap reply">
                  {ASK_BUTTONS.map((label) => {
                    const tapped = label === content.repeat.chat.dealer;
                    return (
                      <li
                        key={label}
                        className={`rounded-full border px-3 py-1.5 text-sm font-medium whitespace-nowrap ${
                          tapped ? "border-[#82C441] bg-[#82C441] text-[#17181c]" : "border-gray-300 text-gray-600"
                        }`}
                        aria-current={tapped || undefined}
                      >
                        {label}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="insights-column middle" aria-hidden="true">
          <div className="timeline-dot" style={{ top: "180px" }}></div>
          <div className="timeline-dot" style={{ top: "520px" }}></div>
          <div className="timeline-dot" style={{ top: "860px" }}></div>
        </div>
        <div className="insights-column right justify-center pb-0">
          <div className="insight-card unlock-card unlock-card--compare pb-0" style={{ paddingBottom: 0 }}>
            <h3>{content.compare.title}</h3>
            <p>{content.compare.body}</p>
            <div className="image-container-guidance !pb-0">
              {compareVisual ?? (
                <div className="guidance-layered-art" role="img" aria-label={content.compare.artLabel}>
                  <div className="guidance-orbit-plane" aria-hidden="true">
                    <img className="guidance-orbit-outer" src={guidanceOrbitOuter} alt="" />
                    <img className="guidance-orbit-inner" src={guidanceOrbitInner} alt="" />
                    <span className="guidance-book-badge">
                      <img src={bookIcon} alt="" />
                    </span>
                    <img className="guidance-orbit-node guidance-orbit-node--large" src={guidanceNodeLarge} alt="" />
                    <img className="guidance-orbit-node guidance-orbit-node--small" src={guidanceNodeSmall} alt="" />
                  </div>
                  {/* RightHand hot list in the slot of the CI stock photo (CI people are not dealers or buyers). */}
                  <RhPhotoCard
                    title="RightHand · hot list"
                    rows={[
                      { strong: "#12 DHA 6, 10 marla", text: "4 buyers asked" },
                      { strong: "#7 Bahria Town, 5 marla", text: "2 buyers asked" },
                    ]}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WhatItDoesSection;
