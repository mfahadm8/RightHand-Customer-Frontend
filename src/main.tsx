import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { langFromParam, loadStrings } from "./i18n/i18n";
import { preloadPage } from "./app/pageChunks";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Application root is missing.");

const root = createRoot(rootElement);
preloadPage(window.location.pathname);
// The first render waits for the link's language (one small file), so it never flashes another.
const lang = langFromParam(new URLSearchParams(window.location.search).get("lang"));
const ready = loadStrings(lang).catch(() => loadStrings("en")).catch(() => {});
void ready.then(() => root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
));
