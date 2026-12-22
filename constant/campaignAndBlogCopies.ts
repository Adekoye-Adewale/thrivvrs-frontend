import type { BlogListingProps } from "@/components/common/blogListingSection";
import type { GiftOfGrowthProps } from "@/components/common/giftOfGrowthSection";
import type { NewsletterFormSectionProps } from "@/components/common/newsletterFormSection";
import type { PageHeroProps } from "@/components/common/pageHeroSection";

export const newsletterPageCopy: NewsletterFormSectionProps = {
    title: "Subscribe to our newsletter",
    description:
        "Stay informed on practical AI adoption and career development insights.",
    submitLabel: "Subscribe Now",
    successMessage:
        "You're subscribed! Watch your inbox for practical AI adoption and career insights from Thrivvrs.",
};

export const giftOfGrowthCopy: GiftOfGrowthProps = {
    eyebrow: "A Christmas gift from Thrivvrs",
    title: "Something special for you.",
    description: "A little Christmas surprise for the year ahead.",
    unwrapLabel: "Unwrap your gift",
    giftPrompt: "Tap the gift to open it",
    reveal: {
        badge: "Christmas 2026 · The Gift of Growth",
        title: "Your 2027 Growth Gift",
        description:
            "Your next personalised career or personal branding service with Thrivvrs in 2027.",
        highlights: [
            "For new and returning clients.",
            "Claim your gift by 10 January 2027.",
            "Use your gift by 5 February 2027.",
        ],
        termsTitle: "Gift terms and eligibility",
        terms: [
            {
                heading: "What can I use my gift for?",
                body: "One new personalised service with Thrivvrs Career and Personal Branding Consulting in 2027, including one-on-one mentorship and accountability. We'll confirm the service, price and availability before payment.",
            },
            {
                heading: "Who can claim it?",
                body: "New and returning clients. One gift per person, applicable to one new service in 2027. Existing work, contracts and invoices are not included. The gift cannot be transferred, exchanged for cash or combined with other offers.",
            },
            {
                heading: "What's excluded?",
                body: "Career Transition Lab and other group programmes or sessions, digital products, recordings, resource bundles, job-alert subscriptions, paid gift vouchers and third-party fees.",
            },
            {
                heading: "Important dates",
                body: "Claim by 10 January 2027, 11:59 pm Qatar time. To redeem your gift, pay the agreed deposit or full service fee by 5 February 2027, 11:59 pm Qatar time. Service delivery may take place later by agreement.",
            },
        ],
    },
    holidayNotice:
        "Claims remain open during our Christmas break. Our team will respond from 4 January 2027.",
    form: {
        title: "Claim your gift",
        description: "Your gift is free to claim. No commitment required.",
        interestOptions: [
            "CV writing and optimisation",
            "LinkedIn profile optimisation",
            "Career development and transition",
            "Business and income development",
            "Personal brand positioning",
            "Mentorship and accountability",
            "Not sure yet",
        ],
        consentLabel:
            "Send me occasional Thrivvrs career resources and updates (optional).",
        submitLabel: "CLAIM MY GIFT",
        campaignCode: "GOG26",
        privacyNoticeHref: "/gift-of-growth-privacy",
    },
};

export const blogPageCopy: {
    hero: PageHeroProps;
    listing: BlogListingProps;
} = {
    hero: {
        eyebrow: "Thrivvrs Editorial",
        title: "Blogs & Articles",
        description:
            "Practical insights, frameworks, and guides on real-world AI adoption, career strategy, and personal brand positioning.",
    },
    listing: {
        posts: [],
        emptyTitle: "New articles are on the way",
        emptyDescription:
            "We are preparing practical, clarity-driven articles on AI adoption and career growth. In the meantime, explore our free career tools or subscribe to the newsletter.",
        emptyCtas: [
            {
                type: "primary",
                title: "Explore Free Resources",
                slug: "/free-resources-practical-tools-to-support-your-career",
            },
            {
                type: "ghost",
                title: "Subscribe to Newsletter",
                slug: "/newsletter",
            },
        ],
    },
};
