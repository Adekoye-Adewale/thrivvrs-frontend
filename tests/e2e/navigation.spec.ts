import { expect, test } from "@playwright/test";

const ACTIVE_ROUTES = [
    { path: "/", heading: /Clarity-Driven Consulting and Innovation/i },
    { path: "/about-thrivvrs-2", heading: /About Thrivvrs/i },
    { path: "/contact-thrivvrs", heading: /Contact Thrivvrs/i },
    {
        path: "/ai-innovation-studio",
        heading: /Practical, ROI-Driven AI for Real-World Adoption/i,
    },
    {
        path: "/how-we-work-ai-innovation-studio",
        heading: /Clarity Before Action/i,
    },
    {
        path: "/solution-ai-innovation-studio",
        heading: /Applied AI Solutions, Designed to Be Built and Scaled/i,
    },
    {
        path: "/career-and-personal-branding-consultation",
        heading:
            /Structured Consulting for Career, Business, and Personal Brand Growth/i,
    },
    { path: "/newsletter", heading: /Subscribe to our newsletter/i },
    { path: "/gift-of-growth", heading: /Something special for you\./i },
    {
        path: "/responsible-ai-and-digital-inclusion-program",
        heading: /Expanding Access to Responsible and Practical AI/i,
    },
    {
        path: "/resources-ai-innovation-studio",
        heading: /Practical AI Resources for Learning and Application/i,
    },
    {
        path: "/free-resources-practical-tools-to-support-your-career",
        heading:
            /Practical tools to support your career, business, and professional growth\./i,
    },
    { path: "/blog", heading: /Blogs & Articles/i },
    {
        path: "/gift-of-growth-privacy",
        heading: /Your 2027 Growth Gift Privacy Notice/i,
    },
    { path: "/privacy-policy", heading: /Privacy Policy/i },
];

test.describe("Active routes, 404, and legacy WordPress redirects", () => {
    for (const route of ACTIVE_ROUTES) {
        test(`renders ${route.path} with status 200 and expected H1`, async ({
            page,
        }) => {
            const response = await page.goto(route.path);
            expect(response?.status()).toBe(200);
            await expect(
                page.getByRole("heading", { level: 1, name: route.heading })
            ).toBeVisible();
            await expect(page.getByRole("banner")).toBeVisible();
            await expect(page.getByRole("contentinfo")).toBeVisible();
        });
    }

    test("renders branded 404 page on unknown routes", async ({ page }) => {
        const response = await page.goto("/this-route-does-not-exist-404");
        expect(response?.status()).toBe(404);
        await expect(
            page.getByRole("heading", {
                level: 1,
                name: /We couldn't find that page/i,
            })
        ).toBeVisible();
        await expect(
            page.getByRole("link", { name: /Back to Home/i })
        ).toBeVisible();
    });

    test("redirects legacy WordPress URLs to active routes", async ({
        page,
    }) => {
        await page.goto("/about-thrivvrs");
        await expect(page).toHaveURL(/\/about-thrivvrs-2$/);

        await page.goto("/programs");
        await expect(page).toHaveURL(
            /\/responsible-ai-and-digital-inclusion-program$/
        );

        await page.goto("/solutions");
        await expect(page).toHaveURL(/\/solution-ai-innovation-studio$/);
    });
});
