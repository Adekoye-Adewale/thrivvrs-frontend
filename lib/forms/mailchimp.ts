import crypto from "node:crypto";

export interface MailchimpSubscriberInput {
    email: string;
    firstName?: string;
    lastName?: string;
    country?: string;
    tags?: string[];
}

export async function upsertMailchimpSubscriber({
    email,
    firstName,
    lastName,
    country,
    tags = [],
}: MailchimpSubscriberInput): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
    const apiKey = process.env.MAILCHIMP_API_KEY;
    const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;

    if (!apiKey || !audienceId) {
        return { ok: true, skipped: true };
    }

    const serverPrefix =
        process.env.MAILCHIMP_SERVER_PREFIX || apiKey.split("-")[1];

    if (!serverPrefix) {
        return { ok: false, error: "Invalid Mailchimp server prefix." };
    }

    const normalizedEmail = email.trim().toLowerCase();
    const subscriberHash = crypto
        .createHash("md5")
        .update(normalizedEmail)
        .digest("hex");

    const baseUrl = `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${audienceId}/members/${subscriberHash}`;
    const authHeader = `Basic ${Buffer.from(`anystring:${apiKey}`).toString("base64")}`;

    const mergeFields: Record<string, string> = {};
    if (firstName) mergeFields.FNAME = firstName;
    if (lastName) mergeFields.LNAME = lastName;
    if (country) mergeFields.COUNTRY = country;

    const upsertRes = await fetch(baseUrl, {
        method: "PUT",
        headers: {
            Authorization: authHeader,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email_address: normalizedEmail,
            status_if_new: "subscribed",
            merge_fields: mergeFields,
        }),
    });

    if (!upsertRes.ok) {
        const text = await upsertRes.text();
        return {
            ok: false,
            error: `Mailchimp error (${upsertRes.status}): ${text.slice(0, 160)}`,
        };
    }

    if (tags.length > 0) {
        await fetch(`${baseUrl}/tags`, {
            method: "POST",
            headers: {
                Authorization: authHeader,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                tags: tags.map((name) => ({ name, status: "active" })),
            }),
        });
    }

    return { ok: true };
}
