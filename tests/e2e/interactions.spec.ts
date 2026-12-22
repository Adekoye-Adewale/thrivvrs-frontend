import { expect, test } from "@playwright/test";

test.describe("Core interactive flows and Zod-validated forms", () => {
    test("cookie consent banner saves preferences and persists across reloads", async ({
        page,
    }) => {
        await page.goto("/");

        const banner = page.getByRole("dialog", { name: /Cookie consent/i });
        await expect(banner).toBeVisible();

        await banner
            .getByRole("button", { name: /Manage Preferences/i })
            .click();
        await expect(
            banner.getByText("Analytics Cookies", { exact: true })
        ).toBeVisible();

        await banner.getByRole("button", { name: /Save Preferences/i }).click();
        await expect(banner).toBeHidden();

        const reopenBtn = page.getByRole("button", {
            name: /Manage cookie preferences/i,
        });
        await expect(reopenBtn).toBeVisible();

        await page.reload();
        await expect(banner).toBeHidden();
        await expect(reopenBtn).toBeVisible();
    });

    test("Home FAQ accordion toggles questions cleanly", async ({ page }) => {
        await page.goto("/");

        const secondQuestion = page.getByRole("button", {
            name: /How do I know which practice is right for me\?/i,
        });
        await expect(secondQuestion).toHaveAttribute("aria-expanded", "false");
        await secondQuestion.click();
        await expect(secondQuestion).toHaveAttribute("aria-expanded", "true");
        await expect(
            page.getByText(/If your challenge involves AI, start with the Studio/i)
        ).toBeVisible();
    });

    test("About values carousel advances smoothly via arrows and dots", async ({
        page,
    }) => {
        await page.goto("/about-thrivvrs-2");

        const nextBtn = page.getByRole("button", { name: /Next slide/i });
        await nextBtn.click();

        const secondDot = page.getByRole("tab", {
            name: /Show Structure Over Motivation/i,
        });
        await expect(secondDot).toHaveAttribute("aria-selected", "true");
    });

    test("Newsletter form validates with Zod and shows success popup on submit", async ({
        page,
    }) => {
        await page.route("**/api/forms/submit", async (route) => {
            await route.fulfill({
                status: 200,
                contentType: "application/json",
                body: JSON.stringify({
                    ok: true,
                    message: "Submitted successfully.",
                }),
            });
        });

        await page.goto("/newsletter");

        // Trigger Zod validation errors on empty submit
        await page.getByRole("button", { name: /Subscribe Now/i }).click();
        await expect(
            page.getByText(/First name must be at least 2 characters/i)
        ).toBeVisible();
        await expect(
            page.getByText(/Please enter a valid email address/i)
        ).toBeVisible();

        // Fill valid details and submit
        await page.getByLabel(/First Name/i).fill("Jane");
        await page.getByLabel(/Last Name/i).fill("Doe");
        await page.getByLabel(/^Email$/i).fill("jane@example.com");
        await page.getByRole("button", { name: /Subscribe Now/i }).click();

        const successDialog = page.getByRole("dialog", {
            name: /Welcome to Thrivvrs!/i,
        });
        await expect(successDialog).toBeVisible();
        await successDialog.getByRole("button", { name: /Done/i }).click();
        await expect(successDialog).toBeHidden();
    });

    test("Free Resources requires cookie acceptance before newsletter gate and PDF unlock", async ({
        page,
    }) => {
        await page.route("**/api/forms/submit", async (route) => {
            await route.fulfill({
                status: 200,
                contentType: "application/json",
                body: JSON.stringify({
                    ok: true,
                    message: "Submitted successfully.",
                }),
            });
        });

        await page.goto(
            "/free-resources-practical-tools-to-support-your-career"
        );

        const gateModal = page.getByRole("dialog", {
            name: /Subscribe to our newsletter/i,
        });

        // Before accepting cookies: gate modal stays hidden and download buttons are disabled
        await expect(gateModal).toBeHidden();
        await expect(
            page.getByText(/Accept cookies to unlock free resources/i)
        ).toBeVisible();
        await expect(
            page.getByRole("button", { name: /Download eBook/i }).first()
        ).toBeDisabled();

        // Accept cookies via the cookie banner
        await page
            .getByRole("dialog", { name: /Cookie consent/i })
            .getByRole("button", { name: /Accept All/i })
            .click();

        // Now the gated newsletter popup appears
        await expect(gateModal).toBeVisible();

        await gateModal.getByLabel(/First Name/i).fill("Alex");
        await gateModal.getByLabel(/Last Name/i).fill("Smith");
        await gateModal.getByLabel(/Country/i).fill("Qatar");
        await gateModal.getByLabel(/Email/i).fill("alex@example.com");
        await gateModal
            .getByRole("button", { name: /^Subscribe$/i })
            .click();

        await expect(gateModal).toBeHidden();

        // Direct download links are now unlocked
        const downloadLinks = page.getByRole("link", {
            name: /Download eBook/i,
        });
        await expect(downloadLinks).toHaveCount(3);

        // Persists unlocked state across reloads
        await page.reload();
        await expect(gateModal).toBeHidden();
        await expect(downloadLinks).toHaveCount(3);
    });

    test("Gift of Growth unwraps reveal, toggles terms, and submits claim form", async ({
        page,
    }) => {
        await page.route("**/api/forms/submit", async (route) => {
            await route.fulfill({
                status: 200,
                contentType: "application/json",
                body: JSON.stringify({
                    ok: true,
                    message: "Submitted successfully.",
                }),
            });
        });

        await page.goto("/gift-of-growth");

        await page.getByRole("button", { name: /Unwrap your gift/i }).click();
        await expect(
            page.getByRole("heading", { name: /Your 2027 Growth Gift/i })
        ).toBeVisible();

        await page
            .getByRole("button", { name: /Gift terms and eligibility/i })
            .click();
        await expect(
            page.getByText(/What can I use my gift for\?/i)
        ).toBeVisible();

        await page.locator("#gift-full-name").fill("Sarah Alfredo");
        await page.locator("#gift-email").fill("sarah@example.com");
        await page.getByRole("button", { name: /CLAIM MY GIFT/i }).click();

        await expect(
            page.getByRole("dialog", { name: /Your Gift Is Claimed!/i })
        ).toBeVisible();
    });
});
