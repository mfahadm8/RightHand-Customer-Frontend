import { lazy, Suspense, type ComponentType } from "react";
import { Route, Routes } from "react-router-dom";
import ListingPage from "@/pages/listing/ListingPage";
import { TOURS_ENABLED } from "@/config/site";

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

/** Dealer plot links (spec 0021): their own chunk, so a listing link does not ship them. */
const PlotPage = lazy(() => import("@/pages/plot/PlotPage"));
/** Spec 0049: a Gold dealer's live plots in one link. */
const MyPlotsPage = lazy(() => import("@/pages/dealer/MyPlotsPage"));
/** Spec 0050: the whole society map for anyone, at map.righthand.pk/<society>. */
const SocietyMapPage = lazy(() => import("@/pages/map/SocietyMapPage"));
/** Spec 0053: every society on one map, at the root of map.righthand.pk. */
const AllSocietiesPage = lazy(() => import("@/pages/map/AllSocietiesPage"));
/** A mistyped or removed link: a small page that points to righthand.pk, never the privacy page. */
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

/** The 360 tour page stays off until VITE_TOURS_ENABLED is "true" (Fahad 2026-12-07). */
const TourPage = TOURS_ENABLED ? lazy(() => import("@/pages/tour/TourPage")) : null;

export const AppRoutes = ({ legal = lazyLegal }: { legal?: LegalPages }) => (
  <Suspense fallback={null}>
    <Routes>
      <Route path="/privacy" element={<legal.Privacy />} />
      <Route path="/terms" element={<legal.Terms />} />
      <Route path="/data-deletion" element={<legal.Privacy />} />
      <Route path="/l/:slug" element={<ListingPage />} />
      <Route path="/p/:code/:handle" element={<PlotPage />} />
      <Route path="/d/:handle" element={<MyPlotsPage />} />
      <Route path="/" element={<AllSocietiesPage />} />
      <Route path="/:society" element={<SocietyMapPage />} />
      {TourPage && <Route path="/l/:code/tour" element={<TourPage />} />}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);
