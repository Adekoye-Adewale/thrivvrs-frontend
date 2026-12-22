import type { MetadataRoute } from "next";
import { getPostSlugs } from "@/lib/sanity/fetchers";
import { pageSeo } from "@/lib/seo";

const SITE_URL = "https://www.thrivvrs.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date();

    const staticRoutes: MetadataRoute.Sitemap = Object.values(pageSeo).map(
        (page) => ({
            url: page.path === "/" ? SITE_URL : `${SITE_URL}${page.path}`,
            lastModified: now,
            changeFrequency: page.path === "/" || page.path === "/blog"
                ? "weekly"
                : "monthly",
            priority: page.path === "/" ? 1 : 0.8,
        })
    );

    const postSlugs = await getPostSlugs();
    const postRoutes: MetadataRoute.Sitemap = postSlugs.map((slug) => ({
        url: `${SITE_URL}/blog/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.7,
    }));

    return [...staticRoutes, ...postRoutes];
}
