import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { langFromParam, loadStrings } from "./i18n/i18n";
import { loadMapPage, pageLoader, preloadPage } from "./app/pageChunks";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Application root is missing.");

const root = createRoot(rootElement);
preloadPage(window.location.pathname);
// The first render waits for the link's language (one small file), so it never flashes another;
// a map page waits only for the strings it shows before a tap.
const lang = langFromParam(new URLSearchParams(window.location.search).get("lang"));
const coreOnly = pageLoader(window.location.pathname) === loadMapPage;
const ready = loadStrings(lang, coreOnly).catch(() => loadStrings("en", coreOnly)).catch(() => {});
void ready.then(() => root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
));
