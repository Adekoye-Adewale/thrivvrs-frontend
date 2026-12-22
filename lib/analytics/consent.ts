export type CookieConsentPreferences = {
    essential: true;
    analytics: boolean;
    marketing: boolean;
    updatedAt: string;
};

export type ConsentStoreSnapshot =
    | { status: "ssr" }
    | { status: "unset" }
    | { status: "set"; preferences: CookieConsentPreferences };

const STORAGE_KEY = "thrivvrs_cookie_consent";
const listeners = new Set<() => void>();

let cachedRaw: string | null | undefined;
let cachedSnapshot: ConsentStoreSnapshot = { status: "unset" };

const SSR_SNAPSHOT: ConsentStoreSnapshot = { status: "ssr" };

function notifyListeners() {
    listeners.forEach((listener) => listener());
}

function syncGoogleConsentMode(preferences: CookieConsentPreferences) {
    if (typeof window === "undefined") return;

    const consentPayload = {
        analytics_storage: preferences.analytics ? "granted" : "denied",
        ad_storage: preferences.marketing ? "granted" : "denied",
        ad_user_data: preferences.marketing ? "granted" : "denied",
        ad_personalization: preferences.marketing ? "granted" : "denied",
    };

    if (typeof window.gtag === "function") {
        window.gtag("consent", "update", consentPayload);
    }

    if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
            event: "cookie_consent_update",
            ...consentPayload,
        });
    }
}

export function subscribeConsent(listener: () => void) {
    listeners.add(listener);

    if (typeof window === "undefined") {
        return () => {
            listeners.delete(listener);
        };
    }

    const handleStorage = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) {
            cachedRaw = undefined;
            listener();
        }
    };

    window.addEventListener("storage", handleStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", handleStorage);
    };
}

export function getConsentSnapshot(): ConsentStoreSnapshot {
    if (typeof window === "undefined") {
        return SSR_SNAPSHOT;
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
        return cachedSnapshot;
    }

    cachedRaw = raw;
    if (!raw) {
        cachedSnapshot = { status: "unset" };
        return cachedSnapshot;
    }

    try {
        const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
        if (
            typeof parsed.analytics === "boolean" &&
            typeof parsed.marketing === "boolean"
        ) {
            cachedSnapshot = {
                status: "set",
                preferences: {
                    essential: true,
                    analytics: parsed.analytics,
                    marketing: parsed.marketing,
                    updatedAt: parsed.updatedAt ?? new Date().toISOString(),
                },
            };
            return cachedSnapshot;
        }
    } catch {
        // Ignore malformed localStorage value
    }

    cachedSnapshot = { status: "unset" };
    return cachedSnapshot;
}

export function getConsentServerSnapshot(): ConsentStoreSnapshot {
    return SSR_SNAPSHOT;
}

export function saveCookieConsent({
    analytics,
    marketing,
}: {
    analytics: boolean;
    marketing: boolean;
}) {
    const preferences: CookieConsentPreferences = {
        essential: true,
        analytics,
        marketing,
        updatedAt: new Date().toISOString(),
    };

    const serialized = JSON.stringify(preferences);
    if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, serialized);
    }

    cachedRaw = serialized;
    cachedSnapshot = { status: "set", preferences };
    syncGoogleConsentMode(preferences);
    notifyListeners();
}
