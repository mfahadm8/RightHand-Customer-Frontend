import { useEffect, useState } from "react";

/**
 * True while any CTA marked [data-cta] other than the header's own is in the viewport. The header hides its
 * button then, so a view never shows two primary CTAs. Re-scans whenever `key` (the route) changes.
 */
export function useOtherCtaInView(key: string): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-cta]:not([data-cta="header"])'));
    if (!targets.length || !("IntersectionObserver" in window)) {
      setInView(false);
      return;
    }
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
      setInView(visible.size > 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [key]);

  return inView;
}
