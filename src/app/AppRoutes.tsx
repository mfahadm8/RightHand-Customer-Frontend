import { lazy, Suspense, type ComponentType } from "react";
import { Route, Routes } from "react-router-dom";
import { TOURS_ENABLED } from "@/config/site";
import { withStrings } from "@/i18n/i18n";
import { OFFICE } from "@/pages/office/host";
import { loadAllSocietiesPage, loadListingPage, loadMapPage, loadMyPlotsPage } from "./pageChunks";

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

/** The listing page (spec 0015) is its own chunk too, so map links do not carry it (spec 0054 budget). */
const ListingPage = lazy(loadListingPage);
/** Dealer plot links (spec 0021): their own chunk, so a listing link does not ship them. */
const PlotPage = lazy(withStrings(() => import("@/pages/plot/PlotPage")));
/** Spec 0049: a Gold dealer's live plots in one link. */
const MyPlotsPage = lazy(loadMyPlotsPage);
/** Spec 0050: the whole society map for anyone, at map.righthand.pk/<society>; spec 0053 a dealer's at /<society>/<handle>. */
const SocietyMapPage = lazy(loadMapPage);
/** Spec 0053: every society on one map, at the root of map.righthand.pk. */
const AllSocietiesPage = lazy(loadAllSocietiesPage);
/** A mistyped or removed link: a small page that points to righthand.pk, never the privacy page. */
const NotFoundPage = lazy(withStrings(() => import("@/pages/NotFoundPage")));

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
      {/* Spec 0057: `/` on `<office>.<root>` is the office page; every other path is the same on every host. */}
      <Route path="/" element={OFFICE ? <MyPlotsPage office={OFFICE} /> : <AllSocietiesPage />} />
      <Route path="/:society" element={<SocietyMapPage />} />
      <Route path="/:society/:handle" element={<SocietyMapPage />} />
      {TourPage && <Route path="/l/:code/tour" element={<TourPage />} />}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);
