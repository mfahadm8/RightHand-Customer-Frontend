import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { langFromParam, loadStrings } from "./i18n/i18n";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Application root is missing.");

const root = createRoot(rootElement);
// A Roman Urdu link waits for its strings (one small file) so it never flashes English first.
const ready = loadStrings(langFromParam(new URLSearchParams(window.location.search).get("lang"))).catch(() => {});
void ready.then(() => root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
));
