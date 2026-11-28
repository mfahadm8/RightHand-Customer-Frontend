import { BUSINESS_ADDRESS, CONTACT_EMAIL, LEGAL_ENTITY } from "@/config/site";
import { termsOfUse } from "@/content/legal/terms.en";
import LegalDocumentPage from "./LegalDocumentPage";

const TermsOfUse = () => (
  <LegalDocumentPage seoKey="terms" document={termsOfUse(LEGAL_ENTITY, CONTACT_EMAIL, BUSINESS_ADDRESS)} />
);

export default TermsOfUse;
