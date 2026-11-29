import { useEffect, useState } from "react";

const SELECTOR = '[data-cta]:not([data-cta="header"])';

/**
 * True while any part of a CTA marked [data-cta] (other than the header's own) is in the viewport. The header
 * hides its button then, so a view never shows two primary CTAs. Starts false so the prerendered HTML (and a
 * page without JS) keeps the header CTA visible. Re-scans when `key` (the route) changes and when CTAs are added
 * to the page later (lazy sections), so no CTA is missed.
 */
export function useOtherCtaInView(key: string): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const visible = new Set<Element>();
    const observed = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
        setInView(visible.size > 0);
      },
      { threshold: 0, rootMargin: "-72px 0px 0px 0px" }, // a CTA tucked under the sticky header does not count
    );
    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((target) => {
        if (observed.has(target)) return;
        observed.add(target);
        observer.observe(target);
      });
      observed.forEach((target) => {
        if (target.isConnected) return;
        observed.delete(target);
        visible.delete(target);
        observer.unobserve(target);
      });
      setInView(visible.size > 0);
    };
    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [key]);

  return inView;
}
