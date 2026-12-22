import type { Metadata } from "next";
import { getPageBySlug } from "@/lib/sanity/fetchers";

const SITE_URL = "https://www.thrivvrs.com";
const SITE_NAME = "Thrivvrs";

export const DEFAULT_OG_IMAGE =
    "https://cdn.sanity.io/images/k37ih5sn/production/ec7db0e2f2fdccff794c4de11b7a1955ef385d82-1536x1024.webp";

export type PageSeoConfig = {
    title: string;
    description: string;
    path: string;
    featuredImage?: string;
    ogImage?: string;
    noIndex?: boolean;
};

export function createPageMetadata({
    title,
    description,
    path,
    featuredImage,
    ogImage,
    noIndex = false,
}: PageSeoConfig): Metadata {
    const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    const resolvedOgImage = featuredImage || ogImage || DEFAULT_OG_IMAGE;

    return {
        title,
        description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            type: "website",
            locale: "en_US",
            url: canonicalUrl,
            siteName: SITE_NAME,
            title: `${title} | ${SITE_NAME}`,
            description,
            images: [{ url: resolvedOgImage, alt: title }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} | ${SITE_NAME}`,
            description,
            images: [resolvedOgImage],
        },
        ...(noIndex
            ? {
                  robots: {
                      index: false,
                      follow: false,
                  },
              }
            : {}),
    };
}

export async function createSanityPageMetadata(
    slug: string,
    fallback: PageSeoConfig
): Promise<Metadata> {
    const sanityPage = await getPageBySlug(slug);
    if (!sanityPage) {
        return createPageMetadata(fallback);
    }

    return createPageMetadata({
        title: sanityPage.seo?.metaTitle || sanityPage.title || fallback.title,
        description: sanityPage.seo?.metaDescription || fallback.description,
        path: fallback.path,
        featuredImage:
            sanityPage.featuredImage?.url ||
            sanityPage.seo?.ogImageUrl ||
            fallback.featuredImage,
        noIndex: sanityPage.seo?.noIndex ?? fallback.noIndex,
    });
}

export const pageSeo = {
    home: {
        title: "Helping With AI Adoption",
        description:
            "Clarity-driven consulting and innovation. Strategic frameworks for practical AI adoption, career growth, and personal brand positioning.",
        path: "/",
        featuredImage: DEFAULT_OG_IMAGE,
    },
    about: {
        title: "About Thrivvrs | Clarity-Driven Consulting and Innovation",
        description:
            "Clarity-driven consulting and innovation across AI adoption, career development, and personal brand positioning. We help individuals and organisations make clearer decisions and achieve measurable progress.",
        path: "/about-thrivvrs-2",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/a7fd05b885413978fc90d0a3cab7d8b939269064-1000x667.webp",
    },
    contact: {
        title: "Contact Thrivvrs",
        description:
            "Have a question, looking for support, or curious about how Thrivvrs can help your business? Our team is always here to guide you.",
        path: "/contact-thrivvrs",
    },
    aiInnovationStudio: {
        title: "AI Innovation Studio",
        description:
            "Practical, ROI-driven AI for real-world adoption. From AI interest to clear decisions, smarter workflows, and applied results.",
        path: "/ai-innovation-studio",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/abc269636fb7be12f62675431cd71bc0c5fa95af-1000x700.webp",
    },
    howWeWorkAiStudio: {
        title: "How We Work | AI Innovation Studio",
        description:
            "Clarity before action. We guide AI adoption through structured decisions, evidence-led testing, and responsible delivery.",
        path: "/how-we-work-ai-innovation-studio",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/1250cf309cc776be17c029aed1573321474b70db-1000x667.webp",
    },
    solutionAiStudio: {
        title: "Solution | AI Innovation Studio",
        description:
            "Applied AI solutions, designed to be built and scaled. Addressing real operational, educational, and decision-making challenges.",
        path: "/solution-ai-innovation-studio",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/ca70de3981861f540e166f56b2827e38e1ef192e-1536x1024.png",
    },
    careerConsultation: {
        title: "Career and Personal Branding Consultation",
        description:
            "For individuals seeking clarity on career direction, business growth, or personal brand positioning.",
        path: "/career-and-personal-branding-consultation",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/840cf92fa64d6b5aa6161e166de71035f3640694-1672x941.png",
    },
    newsletter: {
        title: "Newsletter",
        description:
            "Subscribe to our newsletter and stay informed on practical AI adoption and career development insights.",
        path: "/newsletter",
    },
    giftOfGrowth: {
        title: "Your 2027 Growth Gift",
        description:
            "Claim your free 2027 Growth Gift from Thrivvrs — no commitment required.",
        path: "/gift-of-growth",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/e1b4809301b7950b32ba0d3a3ff9f9a564dd612e-600x401.webp",
    },
    responsibleAiProgram: {
        title: "Responsible AI and Digital Inclusion Program",
        description:
            "A Thrivvrs-led, non-profit public benefit initiative expanding access to AI literacy, practical capability, and responsible, ethical AI application.",
        path: "/responsible-ai-and-digital-inclusion-program",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/1c7c04c2900e4de96051705c47912e2062498b54-1535x1024.webp",
    },
    resourcesAiStudio: {
        title: "Resources | AI Innovation Studio",
        description:
            "Practical AI resources for learning and application across every stage: Learn, Apply, Decide, and Advance.",
        path: "/resources-ai-innovation-studio",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/0ee2a1be3fd5bbc4bffdaed3dca2a376600b44a2-1254x1254.png",
    },
    freeResourcesCareer: {
        title: "Free Resources | Practical Tools To Support Your Career",
        description:
            "Practical tools to support your career, business, and professional growth — available at no cost and designed to be used.",
        path: "/free-resources-practical-tools-to-support-your-career",
        featuredImage:
            "https://cdn.sanity.io/images/k37ih5sn/production/0ee2a1be3fd5bbc4bffdaed3dca2a376600b44a2-1254x1254.png",
    },
    blog: {
        title: "Blog",
        description:
            "Practical insights, articles, and updates on AI adoption, career growth, and personal brand positioning from Thrivvrs.",
        path: "/blog",
    },
    giftOfGrowthPrivacy: {
        title: "Your 2027 Growth Gift Privacy Notice",
        description:
            "Learn how Thrivvrs collects, uses, and protects your information when you claim Your 2027 Growth Gift.",
        path: "/gift-of-growth-privacy",
    },
    privacyPolicy: {
        title: "Privacy Policy",
        description:
            "Privacy Policy outlining how Thrivvrs collects, uses, and safeguards your personal information.",
        path: "/privacy-policy",
    },
} as const satisfies Record<string, PageSeoConfig>;
