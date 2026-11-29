import { useEffect, useState } from "react";

const SELECTOR = '[data-cta]:not([data-cta="header"])';
/** Below this rendered opacity a CTA is still mid-reveal (or not revealed yet) and does not count as seen. */
const MIN_OPACITY = 0.5;
/** Fallback header height when #header is not measurable (prerender, early paint). */
const FALLBACK_HEADER = 64;

/** Product of the computed opacity of the element and every ancestor: what the viewer actually sees. */
function renderedOpacity(element: Element): number {
  let opacity = 1;
  for (let node: Element | null = element; node && node !== document.body; node = node.parentElement) {
    const style = window.getComputedStyle(node);
    if (style.visibility === "hidden" || style.display === "none") return 0;
    opacity *= Number.parseFloat(style.opacity || "1");
    if (opacity < MIN_OPACITY) return opacity;
  }
  return opacity;
}

/**
 * True while another CTA marked [data-cta] (not the header's own) is actually visible: some part of it is below
 * the sticky header and inside the viewport, and it is rendered (its scroll-reveal has run, opacity >= 0.5).
 * The header hides its button then, so a view shows exactly one primary CTA, and never zero: a section CTA that
 * is in the viewport but still at opacity 0 (reveal pending) leaves the header CTA on screen.
 *
 * Starts false so the prerendered HTML (and a page without JS) keeps the header CTA visible. Re-scans when `key`
 * (the route) changes, when CTAs are added later (lazy sections), and when reveals finish (class changes,
 * transitionend, animationend), so the decision follows what is on screen.
 */
export function useOtherCtaInView(key: string): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const intersecting = new Set<Element>();
    const observed = new Set<Element>();
    let frame = 0;

    const evaluate = () => {
      frame = 0;
      let seen = false;
      intersecting.forEach((target) => {
        if (!seen && renderedOpacity(target) >= MIN_OPACITY) seen = true;
      });
      setInView(seen);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(evaluate);
    };

    // The top margin is the real header height, so a CTA tucked fully under the sticky header does not count,
    // but one still peeking out below it does (no moment with two buttons drawn).
    const header = document.getElementById("header");
    const headerHeight = Math.round(header?.getBoundingClientRect().height || FALLBACK_HEADER);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.isIntersecting ? intersecting.add(entry.target) : intersecting.delete(entry.target),
        );
        schedule();
      },
      { threshold: 0, rootMargin: `-${headerHeight}px 0px 0px 0px` },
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
        intersecting.delete(target);
        observer.unobserve(target);
      });
      schedule();
    };
    scan();

    // New nodes (lazy sections) and reveal classes (.is-visible) both change what is seen.
    const mutations = new MutationObserver((records) => {
      if (records.some((record) => record.type === "childList")) scan();
      else if (intersecting.size > 0) schedule();
    });
    mutations.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    const onRevealEnd = () => {
      if (intersecting.size > 0) schedule();
    };
    document.addEventListener("transitionend", onRevealEnd, true);
    document.addEventListener("animationend", onRevealEnd, true);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
      document.removeEventListener("transitionend", onRevealEnd, true);
      document.removeEventListener("animationend", onRevealEnd, true);
    };
  }, [key]);

  return inView;
}
