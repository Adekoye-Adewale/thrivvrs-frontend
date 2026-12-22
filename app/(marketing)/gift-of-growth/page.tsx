import GiftOfGrowthSection from "@/components/common/giftOfGrowthSection";
import { giftOfGrowthCopy } from "@/constant/campaignAndBlogCopies";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.giftOfGrowth);

export default function GiftOfGrowthPage() {
    return <GiftOfGrowthSection content={giftOfGrowthCopy} />;
}
