import type { PortableTextBlock } from "@portabletext/react";
import type { BlogPostSummary } from "@/components/common/blogListingSection";
import type { DownloadableResourceItem } from "@/components/common/resourceDownloadGridSection";
import { sanityFetch } from "./client";
import {
    PAGE_BY_SLUG_QUERY,
    POST_BY_SLUG_QUERY,
    POST_SLUGS_QUERY,
    POSTS_QUERY,
    RESOURCES_QUERY,
    SITE_SETTINGS_QUERY,
} from "./queries";

export type SanityImageAsset = {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
};

export type SanitySeo = {
    metaTitle?: string;
    metaDescription?: string;
    noIndex?: boolean;
    ogImageUrl?: string;
};

export type SanityPageDocument = {
    _id: string;
    title: string;
    slug: string;
    routeGroup: string;
    featuredImage?: SanityImageAsset | null;
    seo?: SanitySeo | null;
    sections?: unknown[] | null;
};

type RawSanityPost = {
    _id: string;
    title: string;
    slug: string;
    contentType?: "article" | "blog";
    excerpt?: string;
    publishedAt?: string;
    readTimeMinutes?: number;
    category?: string;
    image?: SanityImageAsset | null;
};

export type SanityPostDetail = {
    _id: string;
    title: string;
    slug: string;
    contentType?: "article" | "blog";
    excerpt?: string;
    publishedAt?: string;
    readTimeMinutes?: number;
    tags?: string[];
    categories?: { title: string; slug: string }[];
    author?: {
        name: string;
        role?: string;
        bio?: string;
        linkedinUrl?: string;
        avatarUrl?: string;
    } | null;
    image?: SanityImageAsset | null;
    body?: PortableTextBlock[] | null;
    seo?: SanitySeo | null;
    relatedPosts?: RawSanityPost[] | null;
};

export type SanityResource = {
    _id: string;
    title: string;
    slug: string;
    summary: string;
    featured?: boolean;
    accessTier: "free" | "paid";
    priceLabel?: string;
    resourceType?: string;
    stage?: string;
    practice?: string;
    ctaLabel?: string;
    externalUrl?: string;
    requiresEmailGate?: boolean;
    downloadUrl?: string;
    coverImage?: SanityImageAsset | null;
};

function formatDate(isoDate?: string): string {
    if (!isoDate) return "";
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function mapPostToSummary(post: RawSanityPost): BlogPostSummary {
    return {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt ?? "",
        contentType: post.contentType === "blog" ? "blog" : "article",
        publishedAt: formatDate(post.publishedAt),
        readTimeMinutes: post.readTimeMinutes,
        category: post.category,
        image: post.image?.url
            ? {
                  src: post.image.url,
                  alt: post.image.alt ?? post.title,
                  width: post.image.width ?? 1200,
                  height: post.image.height ?? 675,
              }
            : undefined,
    };
}

export async function getSiteSettings() {
    try {
        return await sanityFetch<Record<string, unknown> | null>({
            query: SITE_SETTINGS_QUERY,
            tags: ["siteSettings"],
        });
    } catch {
        return null;
    }
}

export async function getPageBySlug(
    slug: string
): Promise<SanityPageDocument | null> {
    try {
        return await sanityFetch<SanityPageDocument | null>({
            query: PAGE_BY_SLUG_QUERY,
            params: { slug },
            tags: [`page:${slug}`],
        });
    } catch {
        return null;
    }
}

export async function getPosts(): Promise<BlogPostSummary[]> {
    try {
        const posts = await sanityFetch<RawSanityPost[]>({
            query: POSTS_QUERY,
            tags: ["post"],
        });
        return (posts ?? []).map(mapPostToSummary);
    } catch {
        return [];
    }
}

export async function getPostSlugs(): Promise<string[]> {
    try {
        const rows = await sanityFetch<{ slug: string }[]>({
            query: POST_SLUGS_QUERY,
            tags: ["post"],
        });
        return (rows ?? []).map((row) => row.slug).filter(Boolean);
    } catch {
        return [];
    }
}

export async function getPostBySlug(
    slug: string
): Promise<SanityPostDetail | null> {
    try {
        return await sanityFetch<SanityPostDetail | null>({
            query: POST_BY_SLUG_QUERY,
            params: { slug },
            tags: [`post:${slug}`],
        });
    } catch {
        return null;
    }
}

export async function getResources(options?: {
    accessTier?: "free" | "paid";
}): Promise<SanityResource[]> {
    try {
        const all = await sanityFetch<SanityResource[]>({
            query: RESOURCES_QUERY,
            tags: ["resource"],
        });
        const list = all ?? [];
        if (!options?.accessTier) return list;
        return list.filter((item) => item.accessTier === options.accessTier);
    } catch {
        return [];
    }
}

export function mapSanityResourcesToDownloadable(
    resources: SanityResource[]
): DownloadableResourceItem[] {
    return resources
        .filter((item) => Boolean(item.downloadUrl || item.externalUrl))
        .map((item) => ({
            title: item.title,
            description: item.summary,
            ctaLabel: item.ctaLabel || "Download eBook",
            downloadUrl: item.downloadUrl || item.externalUrl || "#",
            coverImage: {
                src:
                    item.coverImage?.url ||
                    "https://cdn.sanity.io/images/k37ih5sn/production/0ee2a1be3fd5bbc4bffdaed3dca2a376600b44a2-1254x1254.png",
                alt: item.coverImage?.alt || item.title,
                width: item.coverImage?.width || 1254,
                height: item.coverImage?.height || 1254,
            },
        }));
}
