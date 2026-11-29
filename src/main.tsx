import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./styles/ci";
import App from "./App.tsx";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Application root is missing.");

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered routes arrive with HTML in #root and data-prerendered set to their path: hydrate only when that path
// is the one in the address bar. dist/404.html served for an unknown URL (or the dev server's empty root) renders
// fresh, which avoids hydration mismatches (React error #418).
const normalise = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);
const prerendered = rootElement.dataset.prerendered;
if (rootElement.hasChildNodes() && prerendered !== undefined && normalise(prerendered) === normalise(window.location.pathname)) {
  hydrateRoot(rootElement, app);
} else {
  rootElement.replaceChildren();
  createRoot(rootElement).render(app);
}
