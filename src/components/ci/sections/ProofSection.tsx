import type { ReactNode } from "react";
import Bg1Markup from "@/assets/ci/images/Isolation_Mode.svg?raw";
import Bg2Markup from "@/assets/ci/images/Isolation_Mode-1.svg?raw";
import ProofMarkup from "@/assets/ci/images/proof-animated.svg?raw";
import type { ProofContent } from "@/content/site/v2/types";

export interface ProofSectionProps {
  content: ProofContent;
  /** Art for card 1 / card 2 / the red band. Defaults keep CI's generic evidence art (brand layer removed). */
  cardVisuals?: [ReactNode?, ReactNode?];
  bandVisual?: ReactNode;
}

/** Decorative art: hidden from screen readers (its label only repeated the card heading next to it). */
const RawArt = ({ markup, className }: { markup: string; className: string }) => (
  <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup }} />
);

/** Ported from Calls Insight home/components/ShowMeProof (Tailwind utilities kept; font-bold → font-[700] for TW3). */
export const ProofSection = ({ content, cardVisuals = [], bandVisual }: ProofSectionProps) => {
  const [card1, card2] = content.cards;
  return (
    <section
      id="proof"
      className="home-proof-motion bg-white py-16 md:py-24 px-4 md:px-12 lg:px-24 flex flex-col items-center text-center overflow-hidden"
      data-reveal
    >
      <div className="home-proof-heading max-w-4xl">
        <p className="text-[#4F7D22] text-lg md:text-xl font-medium mb-3">{content.eyebrow}</p>
        <h2 className="text-gray-900 text-2xl md:text-4xl lg:text-5xl font-[700] leading-snug">{content.title}</h2>
      </div>

      <div className="mt-14 flex flex-col lg:flex-row gap-8 w-full max-w-6xl">
        <div className="home-proof-card home-proof-card--conversation bg-[#353848] text-white rounded-3xl p-6 !pt-0 md:p-10 flex flex-col justify-between flex-1 overflow-hidden">
          <div className="flex justify-center mb-6">
            {cardVisuals[0] ?? (
              <RawArt markup={Bg1Markup} className="home-proof-visual home-proof-visual--conversation w-full" />
            )}
          </div>
          <div className="flex flex-col gap-4 text-left">
            <h3 className="text-2xl md:text-3xl font-semibold">{card1.title}</h3>
            <p className="text-white/70 text-base md:text-lg leading-relaxed">{card1.body}</p>
          </div>
        </div>

        <div className="home-proof-card home-proof-card--evidence bg-[#353848] text-white rounded-3xl  !pt-0  p-6 md:p-10 flex flex-col justify-between flex-1 overflow-hidden">
          <div className="flex justify-center mb-6">
            {cardVisuals[1] ?? (
              <RawArt markup={Bg2Markup} className="home-proof-visual home-proof-visual--evidence w-full" />
            )}
          </div>
          <div className="flex flex-col gap-4 text-left">
            <h3 className="text-2xl md:text-3xl font-semibold">{card2.title}</h3>
            <p className="text-white/70 text-base md:text-lg leading-relaxed">{card2.body}</p>
          </div>
        </div>
      </div>

      <div className="home-proof-conclusion bg-[#DC425F] text-white rounded-3xl p-8 !pb-0 md:p-12 mt-9 max-w-6xl flex flex-col md:flex-row-reverse gap-8 items-center">
        <div className="flex-1 text-center md:text-left pb-8">
          <p className="opacity-90 text-base md:text-lg leading-relaxed">{content.band}</p>
        </div>
        <div className="flex justify-center md:w-1/2">
          {bandVisual ?? (
            <div
              className="home-proof-conclusion-visual w-full max-w-sm md:max-w-md"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: ProofMarkup }}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default ProofSection;
