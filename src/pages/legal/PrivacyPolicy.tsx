import { BUSINESS_ADDRESS, CONTACT_EMAIL, LEGAL_ENTITY } from "@/config/site";
import { privacyPolicy } from "@/content/legal/privacy.en";
import LegalDocumentPage from "./LegalDocumentPage";

const PrivacyPolicy = () => (
  <LegalDocumentPage seoKey="privacy" document={privacyPolicy(LEGAL_ENTITY, CONTACT_EMAIL, BUSINESS_ADDRESS)} />
);

export default PrivacyPolicy;
