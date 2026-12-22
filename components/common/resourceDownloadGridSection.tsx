"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Download, Lock, X } from "lucide-react";
import { H3, P } from "@/components/common/typography";
import { ResourceUnlockForm } from "@/components/forms";
import {
    getConsentServerSnapshot,
    getConsentSnapshot,
    saveCookieConsent,
    subscribeConsent,
} from "@/lib/analytics/consent";
import { trackEvent, trackFreeResourceDownload } from "@/lib/analytics/ga4";
import {
    getResourceGateServerSnapshot,
    getResourceGateSnapshot,
    subscribeResourceGate,
    unlockFreeResources,
} from "@/lib/forms/resourceGateStore";

export type DownloadableResourceItem = {
    title: string;
    description: string;
    ctaLabel: string;
    downloadUrl: string;
    coverImage: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
};

export type ResourceDownloadGridProps = {
    items: DownloadableResourceItem[];
};

export default function ResourceDownloadGridSection({
    section,
}: {
    section: ResourceDownloadGridProps;
}) {
    const consentSnapshot = useSyncExternalStore(
        subscribeConsent,
        getConsentSnapshot,
        getConsentServerSnapshot
    );

    const gateStatus = useSyncExternalStore(
        subscribeResourceGate,
        getResourceGateSnapshot,
        getResourceGateServerSnapshot
    );

    const [dismissed, setDismissed] = useState(false);
    const [selectedResource, setSelectedResource] =
        useState<DownloadableResourceItem | null>(null);

    const hasAcceptedCookies =
        consentSnapshot.status === "set" &&
        consentSnapshot.preferences.analytics;
    const isUnlocked = hasAcceptedCookies && gateStatus === "unlocked";
    const showGateModal =
        hasAcceptedCookies &&
        gateStatus === "locked" &&
        (!dismissed || selectedResource !== null);

    const handleCloseModal = () => {
        setDismissed(true);
        setSelectedResource(null);
    };

    const handleUnlockSuccess = () => {
        unlockFreeResources();
        setDismissed(true);
    };

    return (
        <section className="w-full bg-background py-16 lg:py-24">
            <div className="mx-auto flex w-full max-w-350 flex-col gap-8 px-2.5 md:px-5">
                {consentSnapshot.status !== "ssr" && !hasAcceptedCookies && (
                    <div
                        role="status"
                        className="flex flex-col items-center justify-between gap-4 rounded-xl border border-secondary/40 bg-brand-tint/60 px-6 py-5 text-center sm:flex-row sm:text-left"
                    >
                        <div className="flex flex-col gap-1">
                            <p className="text-base font-extrabold text-primary">
                                Accept cookies to unlock free resources
                            </p>
                            <P className="text-sm text-primary/85">
                                Please accept cookies first so we can securely
                                unlock and deliver your free career eBooks and
                                checklists.
                            </P>
                        </div>
                        <button
                            type="button"
                            onClick={() =>
                                saveCookieConsent({
                                    analytics: true,
                                    marketing: true,
                                })
                            }
                            className="shrink-0 cursor-pointer rounded-md border border-primary bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-light hover:text-primary"
                        >
                            Accept Cookies to Continue
                        </button>
                    </div>
                )}

                <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
                    {section.items.map((item) => (
                        <article
                            key={item.title}
                            className="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-border bg-white shadow-md shadow-black/5"
                        >
                            <div className="flex flex-col">
                                <Image
                                    src={item.coverImage.src}
                                    alt={item.coverImage.alt}
                                    width={item.coverImage.width}
                                    height={item.coverImage.height}
                                    sizes="(min-width: 768px) 33vw, 100vw"
                                    className="aspect-square w-full object-cover"
                                />
                                <div className="flex flex-col gap-3 p-6">
                                    <H3 className="text-xl leading-snug font-extrabold text-primary">
                                        {item.title}
                                    </H3>
                                    <P className="text-sm leading-relaxed font-normal text-primary/90 sm:text-base">
                                        {item.description}
                                    </P>
                                </div>
                            </div>

                            <div className="px-6 pb-6">
                                {isUnlocked ? (
                                    <a
                                        href={item.downloadUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() =>
                                            trackFreeResourceDownload({
                                                resourceTitle: item.title,
                                                fileUrl: item.downloadUrl,
                                                sourceLocation:
                                                    "free_resources_grid",
                                            })
                                        }
                                        className="inline-flex items-center gap-2 rounded-md border border-primary bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-brand-light hover:text-primary"
                                    >
                                        <Download
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                        <span>{item.ctaLabel}</span>
                                    </a>
                                ) : (
                                    <button
                                        type="button"
                                        disabled={!hasAcceptedCookies}
                                        onClick={() => {
                                            trackEvent("free_resource_click", {
                                                resource_title: item.title,
                                                access_tier: "free",
                                                source_location:
                                                    "free_resources_grid",
                                            });
                                            setSelectedResource(item);
                                            setDismissed(false);
                                        }}
                                        className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-primary bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-brand-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <Lock
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                        <span>{item.ctaLabel}</span>
                                    </button>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {showGateModal && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="resource-gate-modal-title"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
                >
                    <div className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-2xl sm:p-8">
                        <button
                            type="button"
                            onClick={handleCloseModal}
                            aria-label="Close newsletter gate"
                            className="absolute top-4 right-4 cursor-pointer rounded-md p-1.5 text-brand-muted transition-colors hover:bg-accent hover:text-primary"
                        >
                            <X className="size-5" aria-hidden="true" />
                        </button>

                        <div className="flex flex-col gap-5">
                            <div className="flex flex-col gap-1.5">
                                <h2
                                    id="resource-gate-modal-title"
                                    className="text-2xl font-extrabold text-primary sm:text-3xl"
                                >
                                    Subscribe to our newsletter
                                </h2>
                                <P className="text-sm text-brand-muted">
                                    Stay ahead with the latest insights,
                                    updates, and expert tips delivered straight
                                    to your inbox — and unlock instant access to
                                    all free career resources.
                                </P>
                            </div>

                            <ResourceUnlockForm
                                resourceTitle={
                                    selectedResource?.title ??
                                    "Thrivvrs Free Career Resources"
                                }
                                downloadUrl={selectedResource?.downloadUrl}
                                submitLabel="Subscribe"
                                onSuccess={handleUnlockSuccess}
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
