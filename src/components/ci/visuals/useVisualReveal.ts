import { useEffect } from "react";

/**
 * useVisualReveal: adds .is-visible to every [data-reveal] under the root as it is about to scroll into view.
 *
 * Same contract as ../useScrollReveal (CI port), tuned for the visuals in this folder (QA round 2, mobile finding 3):
 * threshold 0 with a 15% bottom root margin, so a visual starts just before it enters the viewport instead of after
 * 18% of it is already on screen. On a fast flick or a slow phone the visitor no longer sees an empty armed stage.
 * Reduced motion or no IntersectionObserver: everything is revealed at once.
 */
export function useVisualReveal(rootSelector: string) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px 15% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [rootSelector]);
}
