import NewsletterFormSection from "@/components/common/newsletterFormSection";
import { newsletterPageCopy } from "@/constant/campaignAndBlogCopies";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.newsletter);

export default function NewsletterPage() {
    return (
        <main className="w-full">
            <NewsletterFormSection section={newsletterPageCopy} />
        </main>
    );
}
