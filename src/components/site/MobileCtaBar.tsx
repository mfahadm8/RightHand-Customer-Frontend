import { useEffect, useState } from "react";
import type { CtaContext } from "@/config/site";
import { cta } from "@/content/site/common.en";
import { cn } from "@/utils/cn";
import { CtaLink } from "./CtaButton";

/**
 * One full-width CTA bar on phones (under md). It shows once the hero CTA has scrolled out of view and hides
 * again when the final CTA band or the footer comes into view, so it never covers the legal links.
 */
export const MobileCtaBar = ({ context }: { context: CtaContext }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.querySelector('[data-cta="hero"]');
      if (!hero) return setVisible(false);
      const vh = window.innerHeight;
      const final = document.querySelector('[data-cta="final"]')?.closest("section");
      const footer = document.querySelector("footer");
      const heroGone = hero.getBoundingClientRect().bottom < 0;
      const endInView = [final, footer].some((el) => el && el.getBoundingClientRect().top < vh);
      setVisible(heroGone && !endInView);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      inert={!visible}
      aria-hidden={!visible}
      className={cn(
        "pb-safe fixed inset-x-0 bottom-0 z-30 bg-neutral-900/95 shadow-lg transition-transform duration-200 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="px-4 py-2">
        <CtaLink context={context} label={cta.mobileBar} className="h-12 min-h-0 w-full" />
      </div>
    </div>
  );
};

export default MobileCtaBar;
