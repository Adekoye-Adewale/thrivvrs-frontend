import type { CardsGridSectionProps } from "@/components/common/cardsGridSection";
import type { CtaBannerProps } from "@/components/common/ctaBannerSection";
import type { FaqSectionProps } from "@/components/common/faqSection";
import type { FeatureSplitSectionProps } from "@/components/common/featureSplitSection";
import type { PageHeroProps } from "@/components/common/pageHeroSection";
import type { ProcessCardsSectionProps } from "@/components/common/processCardsSection";
import type { ResourceTiersHeroProps } from "@/components/common/resourceTiersHeroSection";
import type { TestimonialsGridSectionProps } from "@/components/common/testimonialsGridSection";
import type { ValuesCarouselSectionProps } from "@/components/common/valuesCarouselSection";
import type { HeroSectionProps } from "@/components/pages/homePageComponents/heroSection";

const DISCOVERY_CALL_URL = "https://calendar.app.google/w5Q6u4Cky53xUEJDA";

export const aiInnovationStudioCopy: {
    hero: PageHeroProps;
    whatWeDo: FeatureSplitSectionProps;
    focusAreas: ValuesCarouselSectionProps;
    whoWeWorkWith: FeatureSplitSectionProps;
    howClientsEngage: CtaBannerProps;
    testimonials: TestimonialsGridSectionProps;
} = {
    hero: {
        title: "Practical, ROI-Driven AI for Real-World Adoption",
        description:
            "From AI interest to clear decisions, smarter workflows, and applied results.",
        cta: [
            {
                type: "primary",
                title: "Explore Resources",
                slug: "/resources-ai-innovation-studio",
            },
            {
                type: "ghost",
                title: "Book a Discovery Call",
                slug: DISCOVERY_CALL_URL,
                isExternal: true,
            },
        ],
    },
    whatWeDo: {
        eyebrow: "What We Do",
        title: "From AI Interest to Adoption",
        description:
            "We help organisations and professionals move from curiosity to practical application through clear decisions, experimentation, and responsible delivery.",
        theme: "gradient",
        imagePosition: "right",
        cta: [
            {
                type: "ghost",
                title: "Book a Discovery Call",
                slug: DISCOVERY_CALL_URL,
                isExternal: true,
            },
        ],
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/abc269636fb7be12f62675431cd71bc0c5fa95af-1000x700.webp",
            alt: "AI Innovation Studio — From AI Interest to Adoption",
            width: 1000,
            height: 700,
        },
    },
    focusAreas: {
        title: "Focus Areas",
        items: [
            {
                title: "AI Readiness and Strategy",
                description: "Define where AI fits before investing.",
            },
            {
                title: "Education and Capability Building",
                description:
                    "Build the skills and understanding required for effective AI use.",
            },
            {
                title: "Applied Experimentation",
                description: "Test AI in real workflows before scaling.",
            },
            {
                title: "Adoption and Delivery",
                description: "Implement AI where value is proven.",
            },
            {
                title: "Solutions",
                description:
                    "Applied AI solutions built from concept through validation, often in collaboration with domain experts.",
            },
            {
                title: "Resources",
                description:
                    "Free and paid guides, frameworks, and templates for independent learning.",
            },
        ],
    },
    whoWeWorkWith: {
        title: "Who We Work With",
        description:
            "Organisations exploring or adopting AI. Founders building AI into operations. Teams considering training or implementation. Professionals improving their work with AI. Domain experts with problems suited to AI solutions.",
        theme: "light",
        imagePosition: "right",
        cta: [
            {
                type: "ghost",
                title: "Book a Discovery Call",
                slug: DISCOVERY_CALL_URL,
                isExternal: true,
            },
        ],
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/1250cf309cc776be17c029aed1573321474b70db-1000x667.webp",
            alt: "Who We Work With at Thrivvrs AI Innovation Studio",
            width: 1000,
            height: 667,
        },
    },
    howClientsEngage: {
        titleLines: ["How Clients Engage"],
        description:
            "Most clients start with a discovery call. Engagement follows one of two paths: advisory and enablement (strategy, education, adoption support) or solution-focused work (experimentation, prototyping, co-creation).",
        theme: "light-blue",
        cta: [
            {
                type: "primary",
                title: "Explore Resources",
                slug: "/resources-ai-innovation-studio",
            },
            {
                type: "ghost",
                title: "Book a Discovery Call",
                slug: DISCOVERY_CALL_URL,
                isExternal: true,
            },
        ],
    },
    testimonials: {
        title: "What Our Clients Say",
        description:
            "Trusted by teams and businesses worldwide, here’s what people love about working with us.",
        items: [
            {
                quote: "Thrivvrs helped me apply AI in a way that genuinely improved how my business operates. Practical, thoughtful, and aligned with real business needs.",
                authorRole: "Founder",
                authorName: "Carmen Jackson",
                rating: 5,
            },
            {
                quote: "Working with Thrivvrs gave our team clarity on how to approach AI adoption responsibly. We made better decisions and built confidence before scaling.",
                authorRole: "Team Lead",
                authorName: "Sara Torres",
                rating: 5,
            },
            {
                quote: "Thrivvrs introduced a more structured way for me to use AI in my work. The focus on real-world application stood out.",
                authorRole: "Digital Marketing Consultant",
                authorName: "Kel Freiberg",
                rating: 5,
            },
        ],
    },
};

export const howWeWorkAiStudioCopy: {
    hero: PageHeroProps;
    process: ProcessCardsSectionProps;
} = {
    hero: {
        title: "Clarity Before Action",
        description:
            "We guide AI adoption through structured decisions, evidence-led testing, and responsible delivery.",
    },
    process: {
        principles: {
            title: "Working Principles",
            items: [
                "Readiness before implementation",
                "Evidence before commitment",
                "Capability before automation",
                "Value before volume",
                "Context over hype",
            ],
        },
        flow: {
            title: "Engagement Flow",
            steps: [
                {
                    title: "Understand and Assess",
                    description:
                        "Define context, goals, constraints, workflows, and capability.",
                },
                {
                    title: "Clarify and Decide",
                    description:
                        "Support informed decisions before build or buy.",
                },
                {
                    title: "Experiment and Prototype",
                    description: "Test AI in real workflows where appropriate.",
                },
                {
                    title: "Adopt and Deliver",
                    description: "Implement AI where value is proven.",
                },
                {
                    title: "Learn and Scale",
                    description:
                        "Review, refine, and scale responsibly over time.",
                },
            ],
        },
        differentiators: {
            title: "What Makes Us Different",
            items: [
                "No tool-led selling.",
                "We start with your context.",
                "Evidence before implementation.",
                "Readiness before automation.",
                "Context-specific solutions designed for your reality.",
            ],
        },
    },
};

export const solutionAiStudioCopy: {
    hero: HeroSectionProps;
    whatWeBuild: FeatureSplitSectionProps;
    solutionAreas: CardsGridSectionProps;
    howDeveloped: CardsGridSectionProps;
    partnerships: CtaBannerProps;
} = {
    hero: {
        title: "Applied AI Solutions, Designed to Be Built and Scaled",
        description:
            "We design and build solutions that address real operational, educational, and decision-making challenges. Where a problem requires deep industry knowledge, we collaborate with domain experts who bring the context. Thrivvrs brings the AI capability and build process.",
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/ca70de3981861f540e166f56b2827e38e1ef192e-1536x1024.png",
            alt: "Applied AI Solutions, Designed to Be Built and Scaled",
            width: 1536,
            height: 1024,
        },
    },
    whatWeBuild: {
        title: "What We Build",
        description:
            "Our solutions typically sit at the intersection of decision intelligence, workflow optimisation, applied AI and automation, and responsible and ethical AI use.",
        secondaryDescription:
            "Design principles: practical and context-aware, grounded in real user and organisational needs, capable of scaling beyond pilot stage.",
        imagePosition: "left",
        theme: "gradient",
        framedImage: false,
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/11353951ade45cdbdfef62c28cbc312d8ce62f61-1672x941.png",
            alt: "What We Build at Thrivvrs AI Innovation Studio",
            width: 1672,
            height: 941,
        },
    },
    solutionAreas: {
        title: "Current Solution Areas",
        columns: 2,
        theme: "surface",
        cards: [
            {
                title: "AI-Enabled Decision Support Tools",
                description:
                    "Tools that help individuals and organisations make clearer, faster, and more evidence-based decisions using applied AI.",
            },
            {
                title: "AI-Powered Productivity and Workflow Systems",
                description:
                    "Solutions that reduce manual effort, streamline processes, and improve operational efficiency through intelligent automation.",
            },
            {
                title: "Applied AI for Education and Skills Enablement",
                description:
                    "AI systems designed to support learning, capacity building, and practical skill development in structured and responsible ways.",
            },
            {
                title: "Responsible AI and Governance-Aware Systems",
                description:
                    "Solutions that embed ethical considerations, transparency, and risk awareness into how AI is applied and scaled.",
            },
        ],
    },
    howDeveloped: {
        title: "How Solutions Are Developed",
        columns: 4,
        theme: "light",
        cards: [
            {
                badge: "1.",
                title: "Problem Framing and Opportunity Definition",
                description:
                    "Clear articulation of the problem, users, and value.",
            },
            {
                badge: "2.",
                title: "Concept Design and Feasibility Testing",
                description:
                    "Early validation of technical and practical viability.",
            },
            {
                badge: "3.",
                title: "Prototyping and Applied Experimentation",
                description:
                    "Building working prototypes and testing in real contexts.",
            },
            {
                badge: "4.",
                title: "Iteration and Early Validation",
                description:
                    "Refinement based on usage, feedback, and outcomes.",
            },
        ],
    },
    partnerships: {
        titleLines: ["Partnerships"],
        description:
            "We are open to conversations around incubation and accelerator programmes, research and innovation partnerships, early-stage validation collaborations, and aligned institutional or ecosystem support.",
        secondaryDescription:
            "Each solution is evaluated based on problem relevance, ethical considerations, and long-term impact potential.",
        contactEmail: "partnerships@thrivvrs.com",
        theme: "light-blue",
    },
};

export const resourcesAiStudioCopy: {
    hero: ResourceTiersHeroProps;
    beyondResources: CtaBannerProps;
} = {
    hero: {
        title: "Practical AI Resources for Learning and Application",
        description:
            "Resources for different stages: Learn, Apply, Decide, Advance.",
        tiers: [
            {
                icon: "free",
                title: "Free Resources",
                description:
                    "Introductory guides, frameworks, and curated learning materials.",
                cta: {
                    type: "ghost",
                    title: "Download Now",
                    slug: "/free-resources-practical-tools-to-support-your-career",
                    tracking: {
                        eventName: "cta_click",
                        resourceTitle: "Free Resources Hub",
                        accessTier: "free",
                        sourceLocation: "resources_ai_studio_page",
                    },
                },
            },
            {
                icon: "paid",
                title: "Paid Resources",
                description:
                    "Ebooks, applied guides, and templates from real-world work.",
                cta: {
                    type: "ghost",
                    title: "Buy Now",
                    slug: "https://selar.com/thrivvrs-mining-signal-on-linkedin",
                    isExternal: true,
                    tracking: {
                        eventName: "paid_resource_click",
                        resourceTitle:
                            "Mining Signal, Not Attention (Selar Paid Guide)",
                        accessTier: "paid",
                        sourceLocation: "resources_ai_studio_page",
                    },
                },
            },
            {
                icon: "paths",
                title: "Learning Paths",
                description:
                    "Guided paths with demonstrations and applied examples.",
            },
        ],
    },
    beyondResources: {
        titleLines: ["When To Move Beyond Resources"],
        description:
            "Need clarity on priorities? Ready to move from learning to adoption? A discovery call is the next step.",
        theme: "light",
        cta: [
            {
                type: "primary",
                title: "Book a Discovery Call",
                slug: DISCOVERY_CALL_URL,
                isExternal: true,
            },
        ],
    },
};

export const responsibleAiProgramCopy: {
    hero: HeroSectionProps;
    details: CardsGridSectionProps;
    getInvolved: CtaBannerProps;
    faqs: FaqSectionProps;
} = {
    hero: {
        eyebrow: "A Thrivvrs Public Benefit Program",
        title: "Expanding Access to Responsible and Practical AI",
        description:
            "The Responsible AI and Digital Inclusion Program is a Thrivvrs-led, non-profit public benefit initiative expanding access to AI literacy, practical capability, and ethical awareness as AI becomes a core economic and professional skill, while addressing risks of inequality, misinformation, bias, privacy, and security.",
        secondaryDescription:
            "This program exists to ensure AI is used as a tool for empowerment and shared progress through responsible, ethical, and practical application, enabling participants to engage with it safely, thoughtfully, and effectively.",
        image: {
            src: "https://cdn.sanity.io/images/k37ih5sn/production/1c7c04c2900e4de96051705c47912e2062498b54-1535x1024.webp",
            alt: "Responsible AI and Digital Inclusion Program workshop",
            width: 1535,
            height: 1024,
        },
    },
    details: {
        columns: 2,
        theme: "surface",
        cards: [
            {
                title: "Focus Areas",
                bullets: [
                    "Responsible and ethical AI literacy",
                    "Practical, real-world AI capability building",
                    "Digital inclusion and access",
                    "Risk awareness and future readiness",
                ],
            },
            {
                title: "Who It's For",
                bullets: [
                    "Students and early-career individuals",
                    "Educators, schools, and academic staff",
                    "Community groups and local organisations",
                    "Non-profit organisations and foundations",
                    "Institutions focused on education, inclusion, or workforce readiness",
                ],
            },
            {
                title: "How It's Delivered",
                bullets: [
                    "Community workshops and training sessions",
                    "Structured learning modules",
                    "AI literacy and awareness sessions",
                    "Ethical AI discussions and applied demonstrations",
                ],
            },
            {
                title: "SDG Alignment",
                bullets: [
                    "SDG 4: Quality Education",
                    "SDG 8: Decent Work and Economic Growth",
                    "SDG 10: Reduced Inequalities",
                    "SDG 16: Peace, Justice and Strong Institutions",
                ],
            },
        ],
    },
    getInvolved: {
        titleLines: ["Get Involved"],
        description:
            "We welcome expressions of interest from organisations, educators, communities, and partners aligned with responsible and ethical AI principles.",
        contactEmail: "program@thrivvrs.com",
        theme: "light-blue",
    },
    faqs: {
        title: "Common Questions",
        description:
            "Answers to common questions about AI adoption, training, and implementation.",
        items: [
            {
                question: "Is this free?",
                answer: "Yes. Offered at no cost for eligible organisations, subject to alignment and availability.",
            },
            {
                question: "Is this the same as Thrivvrs' consulting services?",
                answer: "No. This operates alongside, not instead of, commercial services.",
            },
            {
                question: "How can we get involved?",
                answer: "Contact program@thrivvrs.com to express interest.",
            },
        ],
    },
};
