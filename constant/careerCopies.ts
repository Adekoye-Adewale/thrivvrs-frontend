import type { CardsGridSectionProps } from "@/components/common/cardsGridSection";
import type { CtaBannerProps } from "@/components/common/ctaBannerSection";
import type { FaqSectionProps } from "@/components/common/faqSection";
import type { FeatureSplitSectionProps } from "@/components/common/featureSplitSection";
import type { PageHeroProps } from "@/components/common/pageHeroSection";
import type { ResourceDownloadGridProps } from "@/components/common/resourceDownloadGridSection";

const DISCOVERY_SESSION_URL = "https://calendar.app.google/w5Q6u4Cky53xUEJDA";

export const careerConsultingCopy: {
    hero: PageHeroProps;
    problemAndMethod: CardsGridSectionProps;
    fourPillars: CardsGridSectionProps;
    programs: CardsGridSectionProps;
    servicesIntro: FeatureSplitSectionProps;
    individualServices: CardsGridSectionProps;
    packages: CardsGridSectionProps;
    featuredResource: FeatureSplitSectionProps;
    strategicSessions: CtaBannerProps;
    whoWeServe: FeatureSplitSectionProps;
    faqs: FaqSectionProps;
} = {
    hero: {
        title: "Structured Consulting for Career, Business, and Personal Brand Growth",
        description:
            "Diagnostic, execution-focused consulting for individuals ready to gain clarity and make practical progress.",
        cta: [
            {
                type: "primary",
                title: "View Programs",
                slug: "#programs",
            },
            {
                type: "ghost",
                title: "Book a Discovery Session",
                slug: DISCOVERY_SESSION_URL,
                isExternal: true,
            },
        ],
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/840cf92fa64d6b5aa6161e166de71035f3640694-1672x941.png",
            alt: "Structured Consulting for Career, Business, and Personal Brand Growth",
            width: 1672,
            height: 941,
        },
    },
    problemAndMethod: {
        columns: 2,
        theme: "light",
        cards: [
            {
                title: "The Problem",
                description:
                    "Most people don't lack ambition. They lack clarity on what to focus on, how to position themselves, and what comes next.",
                image: {
                    src: "https://cdn.sanity.io/images/k37ih5sn/production/a859b165da8f41b5346507400823b39e11044aa2-1672x941.png",
                    alt: "The Problem",
                    width: 1672,
                    height: 941,
                },
            },
            {
                title: "How We Work",
                description:
                    "Every engagement begins with a Discovery Session. You receive a personalised diagnostic report, then you're matched to the right program based on assessment, not assumption.",
                image: {
                    src: "https://cdn.sanity.io/images/k37ih5sn/production/3989f955b079db9e528e4728c567fb2f176e1bd4-1672x941.webp",
                    alt: "Career Consulting — How We Work",
                    width: 1672,
                    height: 941,
                },
            },
        ],
    },
    fourPillars: {
        title: "Four Pillars",
        columns: 4,
        theme: "light-blue",
        cardVariant: "tinted",
        cards: [
            {
                title: "Clarity Before Action",
                description: "Honest assessment before any recommendation.",
            },
            {
                title: "Positioning Over Noise",
                description:
                    "Articulate your value so the right opportunities find you.",
            },
            {
                title: "Practical Skill Development",
                description:
                    "Build the specific skills your direction requires.",
            },
            {
                title: "Structured Growth and Accountability",
                description:
                    "Clear milestones, consistent reviews, accountability to the plan.",
            },
        ],
    },
    programs: {
        id: "programs",
        title: "Programs",
        description:
            "Five programs, each addressing a distinct challenge. Matched through the Discovery Session.",
        cta: [
            {
                type: "primary",
                title: "Book a Discovery Session",
                slug: DISCOVERY_SESSION_URL,
                isExternal: true,
            },
        ],
        columns: 3,
        theme: "light",
        cards: [
            {
                title: "Career Development and Transition",
                description:
                    "For individuals entering the workforce, switching careers, or building momentum without a clear strategy.",
            },
            {
                title: "Business and Income Development",
                description:
                    "For individuals exploring business ideas, freelance income, or alternative pathways. Includes financial planning and investment awareness.",
            },
            {
                title: "Positioning and Personal Brand Development",
                description:
                    "For professionals with skills and experience who aren't visible or attracting the right opportunities.",
            },
            {
                title: "Company Positioning and Visibility",
                description:
                    "For founders and business owners with an existing company that needs clearer market positioning and LinkedIn visibility.",
            },
            {
                title: "Mentorship and Accountability",
                description:
                    "For individuals who have direction but need structured support to stay on track.",
            },
            {
                title: "Bundled Engagement",
                description:
                    "Personal Brand + Company Positioning (both Tier 2) for founders. Runs concurrently with aligned strategy.",
            },
        ],
    },
    servicesIntro: {
        title: "Services",
        description:
            "Standalone deliverables for specific needs. Book individually or as packages.",
        imagePosition: "right",
        theme: "gradient",
        framedImage: false,
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/54879a32f622fd455132a6850239d6988fd4bbd3-1672x941.png",
            alt: "Career and Personal Branding Standalone Services",
            width: 1672,
            height: 941,
        },
    },
    individualServices: {
        title: "Individual Services",
        columns: 3,
        theme: "light",
        cards: [
            {
                title: "CV Writing and Optimisation",
                description:
                    "A professionally written or restructured CV tailored to your target roles, industry expectations, and ATS requirements. Designed to communicate your value clearly and position you competitively.",
            },
            {
                title: "LinkedIn Writing and Optimisation",
                description:
                    "A strategically written and optimised LinkedIn profile designed to communicate professional signal, not just visibility. Built on the same positioning framework behind Mining Signal, Not Attention.",
            },
            {
                title: "Cover Letter Writing",
                description:
                    "A tailored cover letter that aligns with your CV and speaks directly to the role, organisation, or opportunity you're targeting. Clear, specific, and free of generic filler.",
            },
            {
                title: "Interview Preparation",
                description:
                    "Structured, one-on-one interview preparation including mock interviews, feedback on delivery and framing, strategies for communicating your value under pressure, and guidance on salary and offer negotiation. Designed to build confidence through practice, not theory.",
            },
            {
                title: "Business Plan and Proposal Writing",
                description:
                    "A professionally structured business plan or proposal for individuals launching, pitching, or formalising a business idea. Focused on clarity, viability, and presentation quality.",
            },
            {
                title: "Personal Brand Audit",
                description:
                    "A diagnostic review of your overall professional presence: LinkedIn, CV, online visibility, and how you currently position yourself. Identifies gaps, inconsistencies, and opportunities. Serves as a standalone assessment or a starting point before deeper consulting work.",
            },
        ],
    },
    packages: {
        title: "Packages",
        columns: 3,
        theme: "brand-light",
        cards: [
            {
                title: "Professional Documents Package",
                bullets: [
                    "CV Writing and Optimisation",
                    "Cover Letter Writing",
                    "Your core application materials",
                    "Built or rebuilt to a professional standard",
                ],
                cta: {
                    type: "primary",
                    title: "Book a Discovery Session",
                    slug: DISCOVERY_SESSION_URL,
                    isExternal: true,
                },
            },
            {
                title: "Professional Positioning Package",
                bullets: [
                    "CV Writing and Optimisation",
                    "LinkedIn Writing and Optimisation",
                    "Cover Letter Writing",
                    "A complete, aligned professional presence across your key career documents and LinkedIn profile",
                ],
                cta: {
                    type: "primary",
                    title: "Book a Discovery Session",
                    slug: DISCOVERY_SESSION_URL,
                    isExternal: true,
                },
            },
            {
                title: "Complete Career Readiness Package",
                bullets: [
                    "CV Writing and Optimisation",
                    "LinkedIn Writing and Optimisation",
                    "Cover Letter Writing",
                    "Interview Preparation",
                    "The full suite: polished documents, a strong LinkedIn presence, and structured interview preparation.",
                ],
                cta: {
                    type: "primary",
                    title: "Book a Discovery Session",
                    slug: DISCOVERY_SESSION_URL,
                    isExternal: true,
                },
            },
        ],
    },
    featuredResource: {
        id: "resources",
        eyebrow: "Resources",
        title: "Mining Signal, Not Attention: An AI-Powered Guide to LinkedIn Profile Optimisation",
        description:
            "A strategic guide to LinkedIn profile optimisation for professionals who want to be found, trusted, and selected without relying on constant posting or chasing visibility. This guide covers how LinkedIn profiles are evaluated, what professional signal means in practice, and how to design clarity, credibility, and relevance into your profile using structured, AI-supported logic.",
        imagePosition: "right",
        theme: "light",
        framedImage: false,
        cta: [
            {
                type: "ghost",
                title: "Get the Guide",
                slug: "https://selar.com/thrivvrs-mining-signal-on-linkedin",
                isExternal: true,
                tracking: {
                    eventName: "paid_resource_click",
                    resourceTitle:
                        "Mining Signal, Not Attention: An AI-Powered Guide to LinkedIn Profile Optimisation",
                    accessTier: "paid",
                    sourceLocation: "career_consulting_page",
                },
            },
        ],
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/fc60fc1fa0205a7996415bcd3280ea3ac3368f2b-2560x2560.jpg",
            alt: "Mining Signal, Not Attention — LinkedIn Profile Optimisation Guide",
            width: 2560,
            height: 2560,
        },
    },
    strategicSessions: {
        titleLines: ["Strategic Sessions For", "Professional Communities"],
        description:
            "Thrivvrs delivers focused sessions to professional communities on topics including LinkedIn positioning, professional signal, and personal brand clarity. These sessions are offered by invitation or partnership and are separate from the consulting practice's one-on-one programs.",
        contactEmail: "hello@thrivvrs.com",
        theme: "light-blue",
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/132cccfc198c6c6b1c89c8ff774edb91e1a05e97-2560x1097.png",
            alt: "Strategic Sessions for Professional Communities",
            width: 2560,
            height: 1097,
        },
    },
    whoWeServe: {
        title: "Who This Consulting Practice Serves",
        description:
            "This practice is designed for individuals who are serious about making progress but need structured guidance to get there. That includes:",
        bullets: [
            "Students and recent graduates who need direction, not just a degree",
            "Early-career professionals who are building but lack a clear strategy",
            "Career switchers who know they want something different but are unsure how to get there",
            "Individuals exploring business, freelance, or alternative income pathways",
            "Professionals who have experience but are not positioned well enough to attract the right opportunities",
        ],
        imagePosition: "right",
        theme: "light",
        framedImage: false,
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/3649629859612ffcba421fb2d7ed07e2a3fe2bc4-1672x941.png",
            alt: "Who This Consulting Practice Serves",
            width: 1672,
            height: 941,
        },
    },
    faqs: {
        title: "Common Questions",
        description:
            "Answers to common questions about AI adoption, training, and implementation.",
        items: [
            {
                question: "What happens in a Discovery Session?",
                answer: "A diagnostic conversation to assess your situation and match you to the right program. Not a pitch.",
            },
            {
                question: "Do I receive anything?",
                answer: "Yes. A personalised diagnostic report mapping your position, gaps, and direction. Yours to keep regardless.",
            },
            {
                question: "Is this a course or community?",
                answer: "No. One-on-one structured consulting. No courses, groups, or memberships.",
            },
            {
                question: "How is this different from coaching?",
                answer: "This is consulting. Diagnostic, structured, with clear milestones and accountability.",
            },
        ],
    },
};

export const freeResourcesCareerCopy: {
    hero: PageHeroProps;
    downloads: ResourceDownloadGridProps;
} = {
    hero: {
        title: "Practical tools to support your career, business, and professional growth.",
        description:
            "These resources are available at no cost. They are designed to be used, not just downloaded.",
    },
    downloads: {
        items: [
            {
                title: "Is Your LinkedIn Profile Sending the Right Signal?",
                description:
                    "A self-audit checklist that helps you assess how your LinkedIn profile is currently reading to recruiters and hiring managers. Covers every primary section of your profile and tells you exactly where the gaps are.",
                ctaLabel: "Download eBook",
                downloadUrl:
                    "https://cdn.sanity.io/files/k37ih5sn/production/fab05881918078760fbbd85d7bc21dd112d3641b.pdf",
                coverImage: {
                    src: "https://cdn.sanity.io/images/k37ih5sn/production/0ee2a1be3fd5bbc4bffdaed3dca2a376600b44a2-1254x1254.png",
                    alt: "Is Your LinkedIn Profile Sending the Right Signal? Checklist",
                    width: 1254,
                    height: 1254,
                },
            },
            {
                title: "How to Talk to AI and Actually Get Something Useful",
                description:
                    "A practical prompting guide for professionals who want better output from AI tools. Covers the five-question framework behind any strong prompt and includes five ready-to-adapt prompts for interviews, research, writing, planning, and more.",
                ctaLabel: "Download eBook",
                downloadUrl:
                    "https://cdn.sanity.io/files/k37ih5sn/production/af29c156f11579010381e29c77292c4e2131ef9a.pdf",
                coverImage: {
                    src: "https://cdn.sanity.io/images/k37ih5sn/production/5748c9f1f334124934dd26f4d0fcc04c0e61e08c-1254x1254.png",
                    alt: "How to Talk to AI and Actually Get Something Useful Prompt Guide",
                    width: 1254,
                    height: 1254,
                },
            },
            {
                title: "AI Is Changing Hiring. Here Is What That Actually Means for Your Career.",
                description:
                    "A plain-language breakdown of what is shifting in the job market because of AI, which skills are becoming more valuable, and three concrete actions you can take this month regardless of your industry or career stage.",
                ctaLabel: "Download eBook",
                downloadUrl:
                    "https://cdn.sanity.io/files/k37ih5sn/production/06993682c828149367dcdb4533682b6ae8c36982.pdf",
                coverImage: {
                    src: "https://cdn.sanity.io/images/k37ih5sn/production/fc9521ebd79f8541d2c78e6d76c2e7b2c6b61a76-1254x1254.png",
                    alt: "AI Is Changing Hiring. Here Is What That Actually Means for Your Career.",
                    width: 1254,
                    height: 1254,
                },
            },
        ],
    },
};
