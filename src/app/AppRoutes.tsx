import { Navigate, Route, Routes } from "react-router-dom";
import PrivacyPolicy from "@/pages/legal/PrivacyPolicy";
import TermsOfUse from "@/pages/legal/TermsOfUse";
import ListingPage from "@/pages/listing/ListingPage";

export const AppRoutes = () => (
  <Routes>
    <Route path="/privacy" element={<PrivacyPolicy />} />
    <Route path="/terms" element={<TermsOfUse />} />
    <Route path="/data-deletion" element={<PrivacyPolicy />} />
    <Route path="/l/:slug" element={<ListingPage />} />
    <Route path="*" element={<Navigate to="/privacy" replace />} />
  </Routes>
);
