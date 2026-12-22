import LegalDocumentSection from "@/components/common/legalDocumentSection";
import { privacyPolicyCopy } from "@/constant/legalCopies";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.privacyPolicy);

export default function PrivacyPolicyPage() {
    return <LegalDocumentSection document={privacyPolicyCopy} />;
}
