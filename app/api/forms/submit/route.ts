import { NextResponse } from "next/server";
import { z } from "zod";
import {
    footerNewsletterSchema,
    giftOfGrowthClaimSchema,
    newsletterSchema,
    resourceUnlockSchema,
} from "@/components/forms/schemas";
import { upsertMailchimpSubscriber } from "@/lib/forms/mailchimp";
import { sendFormEmails } from "@/lib/forms/resend";
import { verifyRecaptchaToken } from "@/lib/forms/verifyRecaptcha";

const apiPayloadSchema = z.discriminatedUnion("formType", [
    footerNewsletterSchema.extend({
        formType: z.literal("footer-newsletter"),
        recaptchaToken: z.string().nullable().optional(),
    }),
    newsletterSchema.extend({
        formType: z.literal("newsletter"),
        recaptchaToken: z.string().nullable().optional(),
    }),
    resourceUnlockSchema.extend({
        formType: z.literal("resource-unlock"),
        resourceTitle: z.string().optional(),
        downloadUrl: z.string().optional(),
        recaptchaToken: z.string().nullable().optional(),
    }),
    giftOfGrowthClaimSchema.extend({
        formType: z.literal("gift-of-growth"),
        recaptchaToken: z.string().nullable().optional(),
    }),
]);

export async function POST(request: Request) {
    try {
        const json = await request.json();
        const parsed = apiPayloadSchema.safeParse(json);

        if (!parsed.success) {
            return NextResponse.json(
                {
                    ok: false,
                    message:
                        parsed.error.issues[0]?.message ||
                        "Please check your form details and try again.",
                },
                { status: 400 }
            );
        }

        const data = parsed.data;
        const expectedAction = data.formType.replace(/-/g, "_");
        const recaptchaCheck = await verifyRecaptchaToken(
            data.recaptchaToken,
            expectedAction
        );

        if (!recaptchaCheck.ok) {
            return NextResponse.json(
                {
                    ok: false,
                    message:
                        recaptchaCheck.reason ||
                        "reCAPTCHA verification failed.",
                },
                { status: 403 }
            );
        }

        let firstName: string | undefined;
        let lastName: string | undefined;
        let fullName: string | undefined;
        let shouldSyncMailchimp = true;
        let mailchimpTags: string[] = [];

        if (data.formType === "footer-newsletter") {
            mailchimpTags = ["Newsletter", "Footer"];
        } else if (data.formType === "newsletter") {
            firstName = data.firstName;
            lastName = data.lastName;
            fullName = `${data.firstName} ${data.lastName}`.trim();
            mailchimpTags = ["Newsletter"];
        } else if (data.formType === "resource-unlock") {
            firstName = data.firstName;
            lastName = data.lastName;
            fullName = `${data.firstName} ${data.lastName}`.trim();
            mailchimpTags = [
                "Free Resource",
                ...(data.resourceTitle ? [data.resourceTitle] : []),
            ];
        } else if (data.formType === "gift-of-growth") {
            const parts = data.fullName.trim().split(/\s+/);
            firstName = parts[0];
            lastName = parts.slice(1).join(" ") || undefined;
            fullName = data.fullName;
            shouldSyncMailchimp = Boolean(data.consent);
            mailchimpTags = [data.campaignCode, "Gift of Growth"];
        }

        const tasks: Promise<{ ok: boolean; error?: string }>[] = [
            sendFormEmails({
                formType: data.formType,
                email: data.email,
                name: fullName,
                country:
                    data.formType === "resource-unlock"
                        ? data.country
                        : undefined,
                interest:
                    data.formType === "gift-of-growth"
                        ? data.interest
                        : undefined,
                campaignCode:
                    data.formType === "gift-of-growth"
                        ? data.campaignCode
                        : undefined,
                resourceTitle:
                    data.formType === "resource-unlock"
                        ? data.resourceTitle
                        : undefined,
                downloadUrl:
                    data.formType === "resource-unlock"
                        ? data.downloadUrl
                        : undefined,
                consent:
                    data.formType === "gift-of-growth"
                        ? data.consent
                        : undefined,
            }),
        ];

        if (shouldSyncMailchimp) {
            tasks.push(
                upsertMailchimpSubscriber({
                    email: data.email,
                    firstName,
                    lastName,
                    country:
                        data.formType === "resource-unlock"
                            ? data.country
                            : undefined,
                    tags: mailchimpTags,
                })
            );
        }

        const outcomes = await Promise.all(tasks);
        const failed = outcomes.find((item) => !item.ok);

        if (failed) {
            return NextResponse.json(
                {
                    ok: false,
                    message:
                        failed.error ||
                        "Could not complete your submission. Please try again.",
                },
                { status: 502 }
            );
        }

        return NextResponse.json({
            ok: true,
            message: "Submitted successfully.",
        });
    } catch {
        return NextResponse.json(
            {
                ok: false,
                message: "Unexpected error processing your submission.",
            },
            { status: 500 }
        );
    }
}
