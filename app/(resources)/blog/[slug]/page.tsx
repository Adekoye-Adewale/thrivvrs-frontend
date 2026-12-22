import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PortableTextRenderer from "@/components/common/portableTextRenderer";
import { H1, P } from "@/components/common/typography";
import { getPostBySlug } from "@/lib/sanity/fetchers";
import { createPageMetadata, DEFAULT_OG_IMAGE } from "@/lib/seo";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        return createPageMetadata({
            title: "Article Not Found",
            description: "The requested article could not be found.",
            path: `/blog/${slug}`,
            noIndex: true,
        });
    }

    return createPageMetadata({
        title: post.seo?.metaTitle || post.title,
        description: post.seo?.metaDescription || post.excerpt || post.title,
        path: `/blog/${post.slug}`,
        featuredImage:
            post.image?.url || post.seo?.ogImageUrl || DEFAULT_OG_IMAGE,
        noIndex: post.seo?.noIndex,
    });
}

async function PostDetailContent({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const publishedDate = post.publishedAt
        ? new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
          })
        : null;

    return (
        <main className="w-full bg-background py-14 lg:py-20">
            <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 md:px-6">
                <Link
                    href="/blog"
                    className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    <span>Back to Blogs &amp; Articles</span>
                </Link>

                <header className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wider text-secondary uppercase">
                        <span>
                            {post.contentType === "blog"
                                ? "Blog Post"
                                : "Article"}
                        </span>
                        {publishedDate && (
                            <span className="text-brand-muted">
                                · {publishedDate}
                            </span>
                        )}
                        {post.readTimeMinutes && (
                            <span className="text-brand-muted">
                                · {post.readTimeMinutes} min read
                            </span>
                        )}
                    </div>

                    <H1 className="text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-5xl">
                        {post.title}
                    </H1>

                    {post.excerpt && (
                        <P className="text-lg leading-relaxed text-brand-muted">
                            {post.excerpt}
                        </P>
                    )}

                    {post.author && (
                        <div className="flex items-center gap-3 border-t border-border pt-4">
                            <div>
                                <P className="text-sm font-bold text-primary">
                                    {post.author.name}
                                </P>
                                {post.author.role && (
                                    <P className="text-xs text-brand-muted">
                                        {post.author.role}
                                    </P>
                                )}
                            </div>
                        </div>
                    )}
                </header>

                {post.image?.url && (
                    <Image
                        src={post.image.url}
                        alt={post.image.alt || post.title}
                        width={post.image.width || 1200}
                        height={post.image.height || 675}
                        priority
                        sizes="(min-width: 768px) 768px, 100vw"
                        className="h-auto w-full rounded-xl border-15 border-primary object-cover"
                    />
                )}

                {post.body && post.body.length > 0 && (
                    <div className="w-full">
                        <PortableTextRenderer value={post.body} />
                    </div>
                )}

                {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 border-t border-border pt-6">
                        {post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-md bg-accent px-3 py-1 text-xs font-medium text-primary"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}
            </article>
        </main>
    );
}

export default function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <Suspense
            fallback={
                <main className="mx-auto w-full max-w-3xl px-4 py-20">
                    <P className="text-brand-muted">Loading article...</P>
                </main>
            }
        >
            <PostDetailContent params={params} />
        </Suspense>
    );
}
