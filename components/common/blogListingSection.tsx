"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import { H2, H3, P } from "@/components/common/typography";
import { cn } from "@/lib/utils";

export type BlogPostSummary = {
    slug: string;
    title: string;
    excerpt: string;
    contentType: "article" | "blog";
    publishedAt: string;
    readTimeMinutes?: number;
    category?: string;
    image?: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
};

export type BlogListingProps = {
    posts: BlogPostSummary[];
    emptyTitle: string;
    emptyDescription: string;
    emptyCtas: CtaItem[];
};

const FILTERS = [
    { label: "All", value: "all" },
    { label: "Articles", value: "article" },
    { label: "Blog Posts", value: "blog" },
] as const;

export default function BlogListingSection({
    listing,
}: {
    listing: BlogListingProps;
}) {
    const [activeFilter, setActiveFilter] = useState<
        "all" | "article" | "blog"
    >("all");

    const filteredPosts =
        activeFilter === "all"
            ? listing.posts
            : listing.posts.filter((post) => post.contentType === activeFilter);

    return (
        <section className="w-full bg-background py-16 lg:py-24">
            <div className="mx-auto flex w-full max-w-350 flex-col gap-10 px-4 md:px-6">
                <div className="flex flex-wrap items-center justify-center gap-2">
                    {FILTERS.map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() => setActiveFilter(filter.value)}
                            className={cn(
                                "cursor-pointer rounded-md border px-4 py-2 text-sm font-medium transition-colors",
                                activeFilter === filter.value
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-white text-primary hover:bg-accent"
                            )}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {filteredPosts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {filteredPosts.map((post) => (
                            <article
                                key={post.slug}
                                className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
                            >
                                {post.image && (
                                    <Link href={`/blog/${post.slug}`}>
                                        <Image
                                            src={post.image.src}
                                            alt={post.image.alt}
                                            width={post.image.width}
                                            height={post.image.height}
                                            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                            className="aspect-video w-full object-cover"
                                        />
                                    </Link>
                                )}
                                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-2 text-xs font-semibold text-secondary uppercase">
                                            <span>
                                                {post.category ??
                                                    post.contentType}
                                            </span>
                                            {post.readTimeMinutes && (
                                                <span className="text-brand-muted">
                                                    · {post.readTimeMinutes} min
                                                    read
                                                </span>
                                            )}
                                        </div>
                                        <Link href={`/blog/${post.slug}`}>
                                            <H3 className="text-xl font-extrabold text-primary transition-colors hover:text-secondary">
                                                {post.title}
                                            </H3>
                                        </Link>
                                        <P className="text-sm leading-relaxed text-brand-muted">
                                            {post.excerpt}
                                        </P>
                                    </div>
                                    <P className="text-xs text-brand-muted">
                                        {post.publishedAt}
                                    </P>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 rounded-xl border border-border bg-accent/60 px-6 py-14 text-center">
                        <H2 className="text-2xl font-extrabold text-primary sm:text-3xl">
                            {listing.emptyTitle}
                        </H2>
                        <P className="text-base text-primary/85">
                            {listing.emptyDescription}
                        </P>
                        <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
                            {listing.emptyCtas.map((cta) => (
                                <CtaLink
                                    key={cta.slug}
                                    href={cta.slug}
                                    variant={cta.type}
                                    isExternal={cta.isExternal}
                                >
                                    {cta.title}
                                </CtaLink>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
