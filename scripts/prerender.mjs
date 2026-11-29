// Writes static HTML for every public route after `vite build`, so crawlers that skip JavaScript
// (search engines, WhatsApp and Facebook link previews) see the full page and its meta tags.
// Output: dist/index.html (home) and dist/<route>.html, uploaded to S3 as key "<route>" with
// Content-Type text/html. dist/404.html is the CloudFront error page.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const shell = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, SEO, SITE_URL, OG_IMAGE } = await import(pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href);

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** { route: { title, description, ogTitle, ogDescription, canonical, ogImage, noindex } } built from the app's SEO table. */
const ROUTES = Object.fromEntries(
  Object.entries(SEO).map(([route, seo]) => [
    route,
    {
      title: seo.title,
      description: seo.description,
      ogTitle: seo.ogTitle || seo.title,
      ogDescription: seo.ogDescription || seo.description,
      canonical: `${SITE_URL}${route ? `/${route}` : "/"}`,
      ogImage: OG_IMAGE.url,
      noindex: Boolean(seo.noindex),
      url: route === "404" ? "/404" : seo.path,
    },
  ]),
);

const setMeta = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: shell is missing ${pattern}`);
  return html.replace(pattern, (_, before, after) => `${before}${escapeAttr(value)}${after}`);
};

for (const [route, meta] of Object.entries(ROUTES)) {
  let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  html = setMeta(html, /(<meta name="description" content=")[^"]*(")/, meta.description);
  html = setMeta(html, /(<link rel="canonical" href=")[^"]*(")/, meta.canonical);
  html = setMeta(html, /(<meta property="og:title" content=")[^"]*(")/, meta.ogTitle);
  html = setMeta(html, /(<meta property="og:description" content=")[^"]*(")/, meta.ogDescription);
  html = setMeta(html, /(<meta property="og:url" content=")[^"]*(")/, meta.canonical);
  html = setMeta(html, /(<meta property="og:image" content=")[^"]*(")/, meta.ogImage);
  html = setMeta(html, /(<meta name="twitter:title" content=")[^"]*(")/, meta.ogTitle);
  html = setMeta(html, /(<meta name="twitter:description" content=")[^"]*(")/, meta.ogDescription);
  html = setMeta(html, /(<meta name="twitter:image" content=")[^"]*(")/, meta.ogImage);
  html = setMeta(html, /(<meta property="og:image:alt" content=")[^"]*(")/, OG_IMAGE.alt);
  if (meta.noindex) {
    html = html
      .replace(/\s*<link rel="canonical"[^>]*>/, "")
      .replace("</title>", '</title>\n    <meta name="robots" content="noindex" />');
  }
  // data-prerendered tells main.tsx which route this HTML is, so a mismatch (dist/404.html served for an unknown
  // URL) renders fresh instead of hydrating mismatched markup (React error #418).
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered="${escapeAttr(meta.url)}">${render(meta.url)}</div>`,
  );

  const file = route === "" ? "index.html" : `${route}.html`;
  fs.writeFileSync(path.join(dist, file), html);
  console.log(`prerendered /${route} -> ${file}`);
}
fs.rmSync(path.resolve("dist-ssr"), { recursive: true, force: true });
