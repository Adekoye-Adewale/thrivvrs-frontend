"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, SlidersHorizontal, X } from "lucide-react";
import { P } from "@/components/common/typography";
import {
    getConsentServerSnapshot,
    getConsentSnapshot,
    saveCookieConsent,
    subscribeConsent,
} from "@/lib/analytics/consent";
import { cn } from "@/lib/utils";

export default function CookieBanner() {
    const snapshot = useSyncExternalStore(
        subscribeConsent,
        getConsentSnapshot,
        getConsentServerSnapshot
    );

    const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
    const [manualOpen, setManualOpen] = useState(false);
    const [analyticsDraft, setAnalyticsDraft] = useState<boolean | null>(null);
    const [marketingDraft, setMarketingDraft] = useState<boolean | null>(null);

    if (snapshot.status === "ssr") {
        return null;
    }

    const savedPreferences =
        snapshot.status === "set" ? snapshot.preferences : null;
    const analyticsEnabled =
        analyticsDraft ?? savedPreferences?.analytics ?? true;
    const marketingEnabled =
        marketingDraft ?? savedPreferences?.marketing ?? false;

    const showBanner = snapshot.status === "unset" || manualOpen;

    const closeBanner = () => {
        setManualOpen(false);
        setIsPreferencesOpen(false);
        setAnalyticsDraft(null);
        setMarketingDraft(null);
    };

    const handleAcceptAll = () => {
        saveCookieConsent({ analytics: true, marketing: true });
        closeBanner();
    };

    const handleRejectNonEssential = () => {
        saveCookieConsent({ analytics: false, marketing: false });
        closeBanner();
    };

    const handleSavePreferences = () => {
        saveCookieConsent({
            analytics: analyticsEnabled,
            marketing: marketingEnabled,
        });
        closeBanner();
    };

    return (
        <>
            {/* Floating Cookie Preferences Re-open Button */}
            {!showBanner && (
                <button
                    type="button"
                    onClick={() => {
                        setManualOpen(true);
                        setIsPreferencesOpen(true);
                    }}
                    aria-label="Manage cookie preferences"
                    title="Cookie preferences"
                    className="fixed bottom-5 left-5 z-40 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-secondary/40 bg-primary text-brand-light shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-105 hover:bg-secondary hover:text-primary"
                >
                    <Cookie className="size-5" aria-hidden="true" />
                </button>
            )}

            <AnimatePresence>
                {showBanner && (
                    <motion.aside
                        role="dialog"
                        aria-label="Cookie consent"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-2xl overflow-hidden rounded-xl border border-primary/15 bg-white shadow-2xl shadow-primary/20 sm:right-6 sm:bottom-6 sm:left-6"
                    >
                        <div className="h-1 w-full bg-linear-to-r from-primary via-secondary to-brand-light" />

                        <div className="flex flex-col gap-4 p-5 sm:p-6">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex flex-col gap-1">
                                    <h2 className="text-base font-extrabold text-primary sm:text-lg">
                                        We value your privacy
                                    </h2>
                                    <P className="text-xs leading-relaxed text-brand-muted sm:text-sm">
                                        Thrivvrs uses essential cookies to keep
                                        the site running smoothly and optional
                                        analytics cookies to understand how our
                                        resources and guides help you. Read our{" "}
                                        <Link
                                            href="/privacy-policy"
                                            className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-secondary"
                                        >
                                            Privacy Policy
                                        </Link>
                                        .
                                    </P>
                                </div>

                                {manualOpen && (
                                    <button
                                        type="button"
                                        onClick={closeBanner}
                                        aria-label="Close cookie preferences"
                                        className="cursor-pointer rounded-md p-1 text-brand-muted transition-colors hover:bg-accent hover:text-primary"
                                    >
                                        <X
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                    </button>
                                )}
                            </div>

                            <AnimatePresence initial={false}>
                                {isPreferencesOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="flex flex-col gap-3 rounded-lg border border-border bg-accent/60 p-4">
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="text-sm font-bold text-primary">
                                                        Essential Cookies
                                                    </p>
                                                    <p className="text-xs text-brand-muted">
                                                        Required for core site
                                                        functionality and form
                                                        security.
                                                    </p>
                                                </div>
                                                <span className="shrink-0 rounded-full bg-brand-tint px-2.5 py-0.5 text-xs font-semibold text-primary">
                                                    Always On
                                                </span>
                                            </div>

                                            <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-border/70 pt-3">
                                                <div>
                                                    <p className="text-sm font-bold text-primary">
                                                        Analytics Cookies
                                                    </p>
                                                    <p className="text-xs text-brand-muted">
                                                        Helps us measure page
                                                        performance and resource
                                                        downloads (GA4 &amp;
                                                        GTM).
                                                    </p>
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    checked={analyticsEnabled}
                                                    onChange={(event) =>
                                                        setAnalyticsDraft(
                                                            event.target.checked
                                                        )
                                                    }
                                                    className="size-4 shrink-0 accent-primary"
                                                />
                                            </label>

                                            <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-border/70 pt-3">
                                                <div>
                                                    <p className="text-sm font-bold text-primary">
                                                        Marketing Cookies
                                                    </p>
                                                    <p className="text-xs text-brand-muted">
                                                        Used to measure campaign
                                                        effectiveness and
                                                        relevant updates.
                                                    </p>
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    checked={marketingEnabled}
                                                    onChange={(event) =>
                                                        setMarketingDraft(
                                                            event.target.checked
                                                        )
                                                    }
                                                    className="size-4 shrink-0 accent-primary"
                                                />
                                            </label>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setIsPreferencesOpen((prev) => !prev)
                                    }
                                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold text-primary transition-colors hover:text-secondary sm:justify-start"
                                >
                                    <SlidersHorizontal
                                        className="size-3.5"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        {isPreferencesOpen
                                            ? "Hide Preferences"
                                            : "Manage Preferences"}
                                    </span>
                                </button>

                                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                    <button
                                        type="button"
                                        onClick={handleRejectNonEssential}
                                        className="cursor-pointer rounded-md border border-border bg-white px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-accent sm:text-sm"
                                    >
                                        Reject Non-Essential
                                    </button>

                                    {isPreferencesOpen ? (
                                        <button
                                            type="button"
                                            onClick={handleSavePreferences}
                                            className="cursor-pointer rounded-md border border-primary bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-brand-light hover:text-primary sm:text-sm"
                                        >
                                            Save Preferences
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleAcceptAll}
                                            className={cn(
                                                "cursor-pointer rounded-md border border-primary bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-brand-light hover:text-primary sm:text-sm"
                                            )}
                                        >
                                            Accept All
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>
        </>
    );
}
