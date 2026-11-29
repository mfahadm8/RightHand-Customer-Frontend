import type { CtaContext } from "@/config/site";

const BY_ROUTE: Record<string, CtaContext> = {
  "/": "home",
  "/how-it-works": "howItWorks",
  "/features": "features",
  "/onboarding": "onboarding",
};

/** Prefill context for the shared header and footer CTA, so sales can tell which page a chat came from. */
export function routeCtaContext(pathname: string): CtaContext {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return BY_ROUTE[path] ?? "home";
}
