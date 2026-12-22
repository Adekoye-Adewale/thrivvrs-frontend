import type { ContactChannelsSectionProps } from "@/components/common/contactChannelsSection";
import type { CtaBannerProps } from "@/components/common/ctaBannerSection";
import type { FaqSectionProps } from "@/components/common/faqSection";
import type { PageHeroProps } from "@/components/common/pageHeroSection";
import type { PathCardsSectionProps } from "@/components/common/pathCardsSection";
import type { TestimonialSectionProps } from "@/components/common/testimonialSection";
import type { ValuesCarouselSectionProps } from "@/components/common/valuesCarouselSection";
import type { HeroSectionProps } from "@/components/pages/homePageComponents/heroSection";

export type HomePageCopy = {
    hero: HeroSectionProps;
    twoPractices: CtaBannerProps;
    findTheRightPath: PathCardsSectionProps;
    testimonial: TestimonialSectionProps;
    notSureWhereToStart: CtaBannerProps;
    commonQuestions: FaqSectionProps;
};

export const homepageCopy: HomePageCopy = {
    hero: {
        title: "Clarity-Driven Consulting and Innovation",
        description: `Strategic frameworks for practical AI adoption, career growth, and personal brand positioning.`,
        cta: [
            {
                type: "primary",
                title: "Explore AI Innovation Studio",
                slug: "/ai-innovation-studio",
            },
            {
                type: "ghost",
                title: "Explore Career Consulting",
                slug: "/career-and-personal-branding-consultation",
            },
        ],
        image: {
            src: `/images/Thrivvrs- Helping With AI Adoption.webp`,
            alt: `Clarity-Driven Consulting and Innovation`,
            width: 1536,
            height: 1024,
        },
    },
    twoPractices: {
        titleLines: ["Two Practices.", "One Standard."],
        description:
            "Both practices share the same foundation: clarity before action, evidence over assumption, and structured progress over guesswork.",
        theme: "light-blue",
        cta: [
            {
                type: "primary",
                title: "Learn About Thrivvrs",
                slug: "/about-thrivvrs-2",
            },
        ],
    },
    findTheRightPath: {
        title: "Find the Right Path",
        cards: [
            {
                title: "AI Innovation Studio",
                description:
                    "For organisations, teams, and professionals navigating AI adoption. From strategy through implementation.",
                cta: {
                    type: "ghost",
                    title: "Enter AI Innovation Studio",
                    slug: "/ai-innovation-studio",
                },
            },
            {
                title: "Career and Personal Branding Consulting",
                description:
                    "For individuals seeking clarity on career direction, business growth, or personal brand positioning.",
                cta: {
                    type: "ghost",
                    title: "Enter Career and Personal Branding",
                    slug: "/career-and-personal-branding-consultation",
                },
            },
        ],
    },
    testimonial: {
        quote: "“The team brought clarity to our vision and delivered beyond expectation’s. A seamless blend of strategy, execution, and ongoing support.”",
        authorName: "Sarah Alfredo",
        authorRole: "CEO & Co-Founder",
        rating: 5,
        image: {
            src: "/images/Client-Testimonial.webp",
            alt: "Thrivvrs client testimonial",
            width: 1024,
            height: 1024,
        },
    },
    notSureWhereToStart: {
        titleLines: ["Not Sure Where to Start?"],
        description:
            "Book a free discovery call. We'll help you identify the right path.",
        theme: "dark",
        cta: [
            {
                type: "secondary",
                title: "Book a Discovery Call Now",
                slug: "https://calendar.app.google/w5Q6u4Cky53xUEJDA",
                isExternal: true,
            },
        ],
    },
    commonQuestions: {
        title: "Common Questions",
        description:
            "Answers to common questions about AI adoption, training, and implementation.",
        items: [
            {
                question: "What is Thrivvrs?",
                answer: "A consulting and innovation practice operating across two branches: AI Innovation Studio and Career and Personal Branding Consulting.",
            },
            {
                question: "How do I know which practice is right for me?",
                answer: "If your challenge involves AI, start with the Studio. If it involves career, business, or positioning, start with Consulting. Not sure? Book a discovery call.",
            },
            {
                question: "How do I get started?",
                answer: "Both practices begin with a free discovery conversation. Book from either branch page or from this homepage.",
            },
        ],
    },
};

export type AboutPageCopy = {
    hero: PageHeroProps;
    whoWeAre: PathCardsSectionProps;
    whatWeStandOn: ValuesCarouselSectionProps;
    twoPractices: CtaBannerProps;
};

export const aboutPageCopy: AboutPageCopy = {
    hero: {
        title: "About Thrivvrs",
        description:
            "Clarity-driven consulting and innovation across AI adoption, career development, and personal brand positioning.",
        cta: [
            {
                type: "ghost",
                title: "Book A 1:1 Meeting",
                slug: "https://calendar.app.google/w5Q6u4Cky53xUEJDA",
                isExternal: true,
            },
        ],
    },
    whoWeAre: {
        title: "Who We Are",
        cards: [
            {
                title: "Our Mission",
                description:
                    "We help individuals and organisations make clearer decisions, build real capability, and achieve structured, measurable progress.",
            },
            {
                title: "Our Vision",
                description:
                    "To be the practice organisations and professionals turn to when they need clarity, structure, and practical direction",
            },
        ],
    },
    whatWeStandOn: {
        title: "What We Stand On",
        items: [
            {
                title: "Clarity Over Assumption",
                description:
                    "Every engagement starts with assessment before recommendation.",
            },
            {
                title: "Structure Over Motivation",
                description:
                    "Progress comes from frameworks, milestones, and accountability.",
            },
            {
                title: "Substance Over Noise",
                description:
                    "Practical, specific, and directly applicable. No hype.",
            },
            {
                title: "Integrity in Delivery",
                description:
                    "Honest about what we can deliver. Transparent about what we cannot.",
            },
            {
                title: "Capability Before Scale",
                description: "Solid foundations before complexity.",
            },
        ],
    },
    twoPractices: {
        titleLines: ["Two Practices.", "One Standard."],
        description:
            "Both practices share the same foundation: clarity before action, evidence over assumption, and structured progress over guesswork.",
        theme: "light-blue",
        cards: [
            {
                title: "AI Innovation Studio",
                description:
                    "For organisations, teams, and professionals navigating AI adoption. From strategy through implementation.",
                cta: {
                    type: "ghost",
                    title: "Enter AI Innovation Studio",
                    slug: "/ai-innovation-studio",
                },
            },
            {
                title: "Career and Personal Branding Consulting",
                description:
                    "Diagnostic, execution-focused consulting for individuals navigating careers, businesses, and income pathways.",
                cta: {
                    type: "ghost",
                    title: "Enter Now",
                    slug: "/career-and-personal-branding-consultation",
                },
            },
        ],
    },
};

export type ContactPageCopy = {
    hero: PageHeroProps;
    channels: ContactChannelsSectionProps;
};

export const contactPageCopy: ContactPageCopy = {
    hero: {
        title: "Contact Thrivvrs",
        description:
            "Have a question, looking for support, or curious about how Thrivvrs can help your business? Our team is always here to guide you.",
    },
    channels: {
        titleLines: ["We’d love to", "hear from you."],
        emailCards: [
            {
                title: "General Enquiries",
                email: "hello@thrivvrs.com",
            },
            {
                title: "Partnerships And Solutions",
                email: "partnerships@thrivvrs.com",
            },
            {
                title: "Public Benefit Programme",
                email: "program@thrivvrs.com",
            },
        ],
        actionCards: [
            {
                title: "AI Innovation Studio",
                cta: {
                    type: "ghost",
                    title: "Book a Discovery Call",
                    slug: "/ai-innovation-studio",
                },
            },
            {
                title: "Career And Personal Branding Consulting",
                cta: {
                    type: "ghost",
                    title: "Book a Discovery Session",
                    slug: "/career-and-personal-branding-consultation",
                },
            },
        ],
    },
};
