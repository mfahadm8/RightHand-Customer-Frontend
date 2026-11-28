import { cn } from "@/utils/cn";
import { ctaHref, type CtaContext } from "@/config/site";
import { cta } from "@/content/site/common.en";
import { MessageCircle } from "lucide-react";

/** Mint pill, styled after the Calls Insight Button but rendered as a link (a CTA opens WhatsApp or email). */
export const ctaClasses =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-secondary-100 px-6 text-center text-[15px] font-medium tracking-[-0.14px] text-neutral-900 transition-colors duration-200 hover:bg-secondary-300";

interface CtaLinkProps {
  context: CtaContext;
  label?: string;
  className?: string;
  /** Marks the element the mobile CTA bar watches. */
  marker?: "hero" | "final";
}

/** The one CTA link. Uses ctaHref, so it falls back to email when no sales number is set. */
export const CtaLink = ({ context, label = cta.label, className, marker }: CtaLinkProps) => (
  <a
    href={ctaHref(context)}
    target="_blank"
    rel="noopener"
    className={cn(ctaClasses, className)}
    data-cta={marker}
  >
    <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
    <span>{label}</span>
    <span className="sr-only"> {cta.newTab}</span>
  </a>
);

interface CtaButtonProps extends CtaLinkProps {
  tone?: "dark" | "light";
  align?: "start" | "center";
}

/** CTA link with the microcopy line under it. */
export const CtaButton = ({ tone = "light", align = "start", ...link }: CtaButtonProps) => (
  <div className={cn("flex flex-col gap-2", align === "center" ? "items-center text-center" : "items-start")}>
    <CtaLink {...link} />
    <p className={cn("text-[13px] leading-[1.5]", tone === "dark" ? "text-white/70" : "text-neutral-500")}>
      {cta.microcopy}
    </p>
  </div>
);

export default CtaButton;
