const RECAPTCHA_VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";
const MIN_SCORE = 0.5;

export async function verifyRecaptchaToken(
    token: string | null | undefined,
    expectedAction?: string
): Promise<{ ok: boolean; reason?: string }> {
    const secret = process.env.RECAPTCHA_SECRET_KEY;

    // Allow local development without keys configured
    if (!secret) {
        return { ok: true };
    }

    if (!token) {
        return {
            ok: false,
            reason: "reCAPTCHA verification token is missing. Please try again.",
        };
    }

    const body = new URLSearchParams({
        secret,
        response: token,
    });

    const response = await fetch(RECAPTCHA_VERIFY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
    });

    if (!response.ok) {
        return {
            ok: false,
            reason: "Could not reach reCAPTCHA verification service.",
        };
    }

    const result = (await response.json()) as {
        success?: boolean;
        score?: number;
        action?: string;
    };

    if (!result.success) {
        return { ok: false, reason: "reCAPTCHA verification failed." };
    }

    if (typeof result.score === "number" && result.score < MIN_SCORE) {
        return {
            ok: false,
            reason: "Suspicious activity detected. Please try again.",
        };
    }

    if (expectedAction && result.action && result.action !== expectedAction) {
        return { ok: false, reason: "reCAPTCHA action mismatch." };
    }

    return { ok: true };
}
