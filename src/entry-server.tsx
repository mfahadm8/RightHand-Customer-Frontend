import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import PrivacyPolicy from "./pages/legal/PrivacyPolicy";
import TermsOfUse from "./pages/legal/TermsOfUse";

const legal = { Privacy: PrivacyPolicy, Terms: TermsOfUse };

/** Renders a route to HTML at build time, so crawlers that skip JavaScript still see the page. */
export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App legal={legal} />
    </StaticRouter>,
  );
}
