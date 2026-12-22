import LegalDocumentSection from "@/components/common/legalDocumentSection";
import { giftOfGrowthPrivacyCopy } from "@/constant/legalCopies";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.giftOfGrowthPrivacy);

export default function GiftOfGrowthPrivacyPage() {
    return <LegalDocumentSection document={giftOfGrowthPrivacyCopy} />;
}
