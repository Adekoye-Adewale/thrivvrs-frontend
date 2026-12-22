declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

export type AnalyticsEventParams = Record<
    string,
    string | number | boolean | undefined
>;

export type ResourceTrackingEvent = {
    eventName: "free_resource_download" | "paid_resource_click" | "cta_click";
    resourceTitle: string;
    accessTier?: "free" | "paid";
    destinationUrl?: string;
    sourceLocation?: string;
};

export function trackEvent(eventName: string, params?: AnalyticsEventParams) {
    if (typeof window === "undefined") {
        return;
    }

    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params);
    }

    if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
            event: eventName,
            ...params,
        });
    }
}

export function trackFormSubmission(formType: string, label?: string) {
    trackEvent("generate_lead", {
        form_type: formType,
        event_category: "forms",
        event_label: label ?? formType,
    });
}

export function trackFreeResourceDownload({
    resourceTitle,
    fileUrl,
    sourceLocation = "free_resources_page",
}: {
    resourceTitle: string;
    fileUrl: string;
    sourceLocation?: string;
}) {
    const fileName = fileUrl.split("/").pop() || resourceTitle;

    trackEvent("file_download", {
        file_name: fileName,
        link_url: fileUrl,
        resource_title: resourceTitle,
        access_tier: "free",
        source_location: sourceLocation,
    });

    trackEvent("free_resource_download", {
        resource_title: resourceTitle,
        file_url: fileUrl,
        access_tier: "free",
        source_location: sourceLocation,
    });
}

export function trackPaidResourceClick({
    resourceTitle,
    destinationUrl,
    sourceLocation = "resources_page",
}: {
    resourceTitle: string;
    destinationUrl: string;
    sourceLocation?: string;
}) {
    trackEvent("paid_resource_click", {
        resource_title: resourceTitle,
        link_url: destinationUrl,
        access_tier: "paid",
        source_location: sourceLocation,
    });

    trackEvent("select_item", {
        item_list_name: sourceLocation,
        item_name: resourceTitle,
        access_tier: "paid",
        link_url: destinationUrl,
    });
}
