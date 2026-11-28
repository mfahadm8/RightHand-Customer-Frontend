import type { ReactNode } from "react";
import type { FeatureRow, FeatureRowsContent } from "@/content/site/v2/types";
import { RichText } from "../RichText";

export interface FeatureRowsSectionProps {
  content: FeatureRowsContent;
  /** Visual per row, keyed by FeatureRow.id. Rows without one render text only. */
  visuals?: Record<string, ReactNode>;
}

interface RowProps {
  row: FeatureRow;
  visual?: ReactNode;
  reverse: boolean;
}

/**
 * One row of Calls Insight about/About (inner Section). The CI image + logo-orbit overlay is replaced by a visual
 * slot (the orbit was positioned over the CI logo inside the CI photo, so it does not carry over).
 */
const Row = ({ row, visual, reverse }: RowProps) => (
  <div id={row.id} className={`about-section flex flex-col md:flex-row ${reverse ? "md:flex-row-reverse" : ""} items-start gap-16 `}>
    <div className="flex-1 space-y-8 about-text">
      <div>
        <h4 className="md:text-[20px] mb-3 text-[16px] font-medium text-[#82C441]">{row.eyebrow}</h4>
        <h2 className="text-[38px] md:text-[64px] font-[700] text-[#232323] mt-4 leading-[1.2]">{row.title}</h2>
      </div>
      <div className="space-y-4 text-[#6A6969] text-[18px] leading-[1.5]">
        {row.paragraphs.map((p) => (
          <p key={p}>
            <RichText text={p} />
          </p>
        ))}
      </div>
    </div>
    {visual && (
      <div className="flex-1 about-image relative flex justify-center">
        <div className="about-bg-shape absolute rounded-[500px] w-[360px] h-[460px] blur-md opacity-70"></div>
        <div className="about-image-art w-full max-w-md relative z-[2]">{visual}</div>
      </div>
    )}
  </div>
);

/** Ported from Calls Insight about/About (AboutSection): rows inside the green left rule, alternating sides. */
export const FeatureRowsSection = ({ content, visuals = {} }: FeatureRowsSectionProps) => (
  <section className="about-wrapper">
    <br />
    <br />
    <div className="bg-white md:border-l-[6px] md:pl-10 border-[#CFE4BA] flex flex-col gap-24">
      {content.rows.map((row, index) => (
        <Row key={row.id} row={row} visual={visuals[row.id]} reverse={index % 2 === 1} />
      ))}
    </div>
    <br />
  </section>
);

export default FeatureRowsSection;
