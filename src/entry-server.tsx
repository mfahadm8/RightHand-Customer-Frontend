/* eslint-disable react-refresh/only-export-components -- build-time SSR entry, never hot-reloaded */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { SEO, OG_IMAGE } from "./content/site/v2/seo";
export { SITE_URL } from "./config/site";

/** Renders a route to HTML at build time, so crawlers that skip JavaScript still see the page. */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
