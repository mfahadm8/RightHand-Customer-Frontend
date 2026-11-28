import { Route, Routes } from "react-router-dom";
import DataDeletion from "@/pages/legal/DataDeletion";
import PrivacyPolicy from "@/pages/legal/PrivacyPolicy";
import TermsOfUse from "@/pages/legal/TermsOfUse";
import Features from "@/pages/site/Features";
import Home from "@/pages/site/home/Home";
import HowItWorks from "@/pages/site/HowItWorks";
import NotFound from "@/pages/site/NotFound";
import Onboarding from "@/pages/site/Onboarding";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/how-it-works" element={<HowItWorks />} />
    <Route path="/features" element={<Features />} />
    <Route path="/onboarding" element={<Onboarding />} />
    <Route path="/privacy" element={<PrivacyPolicy />} />
    <Route path="/terms" element={<TermsOfUse />} />
    <Route path="/data-deletion" element={<DataDeletion />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);
