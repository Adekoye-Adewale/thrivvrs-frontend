declare global {
    interface Window {
        grecaptcha?: {
            ready: (cb: () => void) => void;
            execute: (
                siteKey: string,
                options: { action: string }
            ) => Promise<string>;
        };
    }
}

export async function executeRecaptcha(action: string): Promise<string | null> {
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (!siteKey || typeof window === "undefined" || !window.grecaptcha) {
        return null;
    }

    return new Promise((resolve) => {
        window.grecaptcha?.ready(async () => {
            try {
                const token = await window.grecaptcha?.execute(siteKey, {
                    action,
                });
                resolve(token ?? null);
            } catch {
                resolve(null);
            }
        });
    });
}
