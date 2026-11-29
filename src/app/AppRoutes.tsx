import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import PrivacyPolicy from "@/pages/legal/PrivacyPolicy";
import TermsOfUse from "@/pages/legal/TermsOfUse";

const TourPage = lazy(() => import("@/pages/tour/TourPage"));

export const AppRoutes = () => (
  <Routes>
    <Route path="/privacy" element={<PrivacyPolicy />} />
    <Route path="/terms" element={<TermsOfUse />} />
    <Route path="/data-deletion" element={<PrivacyPolicy />} />
    <Route path="/l/:code/tour" element={<Suspense fallback={null}><TourPage /></Suspense>} />
    <Route path="*" element={<Navigate to="/privacy" replace />} />
  </Routes>
);
