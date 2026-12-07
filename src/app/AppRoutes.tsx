import { lazy, Suspense, type ComponentType } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ListingPage from "@/pages/listing/ListingPage";

export interface LegalPages {
  Privacy: ComponentType;
  Terms: ComponentType;
}

/**
 * Legal pages load as their own chunk in the browser, so a listing link (the 3G path) ships
 * only the listing page. The build-time prerender passes them in eagerly (entry-server.tsx).
 */
const lazyLegal: LegalPages = {
  Privacy: lazy(() => import("@/pages/legal/PrivacyPolicy")),
  Terms: lazy(() => import("@/pages/legal/TermsOfUse")),
};

export const AppRoutes = ({ legal = lazyLegal }: { legal?: LegalPages }) => (
  <Suspense fallback={null}>
    <Routes>
      <Route path="/privacy" element={<legal.Privacy />} />
      <Route path="/terms" element={<legal.Terms />} />
      <Route path="/data-deletion" element={<legal.Privacy />} />
      <Route path="/l/:slug" element={<ListingPage />} />
      <Route path="*" element={<Navigate to="/privacy" replace />} />
    </Routes>
  </Suspense>
);
