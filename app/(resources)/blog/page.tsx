import { Suspense } from "react";
import BlogPageComponents from "@/components/pages/blogPageComponents";
import { getPosts } from "@/lib/sanity/fetchers";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.blog);

async function BlogContent() {
    const posts = await getPosts();
    return <BlogPageComponents posts={posts} />;
}

export default function BlogPage() {
    return (
        <Suspense fallback={<BlogPageComponents posts={[]} />}>
            <BlogContent />
        </Suspense>
    );
}
