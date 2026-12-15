/** Spec 0057: the office name a page's host carries, `<name>.<VITE_SUBDOMAIN_ROOT>`. Tiny, in the
 * first chunk: it picks what `/` shows. The site file and merging load only on an office host. */
import { SUBDOMAIN_ROOT } from "@/config/site";

/** 3-30 lowercase letters, digits and hyphens, no hyphen at either end or doubled, fewer than 7 digits in all (the backend's rule). */
export const NAME = /^(?!.*--)(?!(?:\D*\d){7})[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;
/** The distribution's named hosts and the spec's reserved names: never an office. */
const NAMED = ["www", "map", "link", "api", "admin", "app", "portal", "mail"];

export function officeName(host: string, root = SUBDOMAIN_ROOT) {
  const h = host.toLowerCase(), name = root && h.endsWith(`.${root}`) ? h.slice(0, -root.length - 1) : "";
  return NAME.test(name) && !NAMED.includes(name) ? name : "";
}

/** This page's office name, or "" (the feature is inert without `VITE_SUBDOMAIN_ROOT`). */
export const OFFICE = typeof window === "undefined" ? "" : officeName(window.location.hostname);
