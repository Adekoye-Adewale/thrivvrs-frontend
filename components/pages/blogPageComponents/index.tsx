import BlogListingSection, {
    type BlogPostSummary,
} from "@/components/common/blogListingSection";
import PageHeroSection from "@/components/common/pageHeroSection";
import { blogPageCopy } from "@/constant/campaignAndBlogCopies";

export default function BlogPageComponents({
    posts = [],
}: {
    posts?: BlogPostSummary[];
}) {
    return (
        <main className="w-full">
            <PageHeroSection hero={blogPageCopy.hero} />
            <BlogListingSection
                listing={{
                    ...blogPageCopy.listing,
                    posts,
                }}
            />
        </main>
    );
}
