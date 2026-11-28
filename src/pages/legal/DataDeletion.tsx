import { CONTACT_EMAIL, LEGAL_ENTITY } from "@/config/site";
import { dataDeletion } from "@/content/legal/data-deletion.en";
import LegalDocumentPage from "./LegalDocumentPage";

const DataDeletion = () => (
  <LegalDocumentPage seoKey="data-deletion" document={dataDeletion(LEGAL_ENTITY, CONTACT_EMAIL)} />
);

export default DataDeletion;
