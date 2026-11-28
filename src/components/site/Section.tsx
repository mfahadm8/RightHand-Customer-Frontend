import { cn } from "@/utils/cn";
import type { ReactNode } from "react";
import RichText from "./RichText";

export type SectionTone = "dark" | "darker" | "light" | "muted";

const toneClasses: Record<SectionTone, string> = {
  dark: "bg-neutral-900 text-white",
  darker: "bg-neutral-800 text-white",
  light: "bg-white text-neutral-900",
  muted: "bg-neutral-50 text-neutral-900",
};

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  title?: string;
  sub?: string;
  /** Hide the heading visually but keep it for screen readers. */
  srOnlyTitle?: boolean;
  className?: string;
  children?: ReactNode;
}

const isDarkTone = (tone: SectionTone) => tone === "dark" || tone === "darker";

/** A page band with an optional H2 and sub line. */
export const Section = ({ id, tone = "light", title, sub, srOnlyTitle, className, children }: SectionProps) => {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn("py-14 md:py-20", toneClasses[tone], className)}
    >
      <div className="site-container">
        {title && (
          <div className={cn("mb-8 max-w-[760px] md:mb-10", srOnlyTitle && "sr-only")}>
            <h2 id={headingId} className="site-h2">
              {title}
            </h2>
            {sub && (
              <p className={cn("site-lead mt-3", isDarkTone(tone) ? "text-white/75" : "text-neutral-500")}>
                <RichText text={sub} />
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;
