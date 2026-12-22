import { Resend } from "resend";

export interface SendFormEmailsInput {
    formType:
        | "footer-newsletter"
        | "newsletter"
        | "resource-unlock"
        | "gift-of-growth";
    email: string;
    name?: string;
    country?: string;
    interest?: string;
    campaignCode?: string;
    resourceTitle?: string;
    downloadUrl?: string;
    consent?: boolean;
}

export async function sendFormEmails(
    input: SendFormEmailsInput
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        return { ok: true, skipped: true };
    }

    const resend = new Resend(apiKey);
    const from =
        process.env.RESEND_FROM_EMAIL || "Thrivvrs <noreply@thrivvrs.com>";
    const teamEmail = process.env.RESEND_TEAM_EMAIL || "hello@thrivvrs.com";

    const subjectMap: Record<SendFormEmailsInput["formType"], string> = {
        "footer-newsletter": "New Footer Newsletter Subscription",
        newsletter: "New Newsletter Subscription",
        "resource-unlock": `Free Resource Downloaded: ${input.resourceTitle ?? "Resource"}`,
        "gift-of-growth": `New 2027 Growth Gift Claim (${input.campaignCode ?? "GOG26"})`,
    };

    const userConfirmationMap: Record<
        SendFormEmailsInput["formType"],
        { subject: string; html: string }
    > = {
        "footer-newsletter": {
            subject: "Welcome to Thrivvrs Updates",
            html: `<p>Hi${input.name ? ` ${input.name}` : ""},</p><p>Thanks for subscribing to Thrivvrs. You'll receive practical AI adoption and career development insights directly in your inbox.</p><p>— The Thrivvrs Team</p>`,
        },
        newsletter: {
            subject: "Welcome to the Thrivvrs Newsletter",
            html: `<p>Hi${input.name ? ` ${input.name}` : ""},</p><p>Thanks for subscribing to our newsletter. We share clarity-driven insights on practical AI adoption and career growth.</p><p>— The Thrivvrs Team</p>`,
        },
        "resource-unlock": {
            subject: `Your Free Resource: ${input.resourceTitle ?? "Thrivvrs Guide"}`,
            html: `<p>Hi${input.name ? ` ${input.name}` : ""},</p><p>Thank you for downloading <strong>${input.resourceTitle ?? "your Thrivvrs resource"}</strong>.</p>${input.downloadUrl ? `<p><a href="${input.downloadUrl}">Click here to access your PDF anytime</a>.</p>` : ""}<p>— The Thrivvrs Team</p>`,
        },
        "gift-of-growth": {
            subject: "Your 2027 Growth Gift Claim Confirmed",
            html: `<p>Hi${input.name ? ` ${input.name}` : ""},</p><p>We have received your claim for <strong>Your 2027 Growth Gift</strong> (Campaign: ${input.campaignCode ?? "GOG26"}). Our team will follow up with you from 4 January 2027.</p><p>— The Thrivvrs Team</p>`,
        },
    };

    const detailRows = [
        `<li><strong>Form:</strong> ${input.formType}</li>`,
        input.name ? `<li><strong>Name:</strong> ${input.name}</li>` : "",
        `<li><strong>Email:</strong> ${input.email}</li>`,
        input.country
            ? `<li><strong>Country:</strong> ${input.country}</li>`
            : "",
        input.interest
            ? `<li><strong>Interest:</strong> ${input.interest}</li>`
            : "",
        input.resourceTitle
            ? `<li><strong>Resource:</strong> ${input.resourceTitle}</li>`
            : "",
        input.campaignCode
            ? `<li><strong>Campaign:</strong> ${input.campaignCode}</li>`
            : "",
        typeof input.consent === "boolean"
            ? `<li><strong>Marketing Opt-in:</strong> ${input.consent ? "Yes" : "No"}</li>`
            : "",
    ]
        .filter(Boolean)
        .join("");

    const confirmation = userConfirmationMap[input.formType];

    const [teamResult, userResult] = await Promise.all([
        resend.emails.send({
            from,
            to: [teamEmail],
            replyTo: input.email,
            subject: subjectMap[input.formType],
            html: `<h2>${subjectMap[input.formType]}</h2><ul>${detailRows}</ul>`,
        }),
        resend.emails.send({
            from,
            to: [input.email],
            subject: confirmation.subject,
            html: confirmation.html,
        }),
    ]);

    if (teamResult.error || userResult.error) {
        return {
            ok: false,
            error:
                teamResult.error?.message ||
                userResult.error?.message ||
                "Failed to send email via Resend.",
        };
    }

    return { ok: true };
}
