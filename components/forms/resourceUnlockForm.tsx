"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Download } from "lucide-react";
import { trackFreeResourceDownload } from "@/lib/analytics/ga4";
import { submitFormRequest } from "@/lib/forms/submitForm";
import {
    FormStatusOverlay,
    type FormOverlayStatus,
} from "./formStatusOverlay";
import {
    resourceUnlockSchema,
    type ResourceUnlockValues,
} from "./schemas";

export interface ResourceUnlockFormProps {
    resourceTitle?: string;
    downloadUrl?: string;
    submitLabel?: string;
    onSuccess?: (values: ResourceUnlockValues) => void | Promise<void>;
}

export function ResourceUnlockForm({
    resourceTitle,
    downloadUrl,
    submitLabel = "Subscribe & Unlock Download",
    onSuccess,
}: ResourceUnlockFormProps) {
    const [status, setStatus] = useState<FormOverlayStatus>("idle");
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ResourceUnlockValues>({
        resolver: zodResolver(resourceUnlockSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            country: "",
            email: "",
        },
    });

    const onSubmit = async (values: ResourceUnlockValues) => {
        setServerError(null);
        setStatus("submitting");

        const result = await submitFormRequest({
            formType: "resource-unlock",
            firstName: values.firstName,
            lastName: values.lastName,
            country: values.country,
            email: values.email,
            resourceTitle,
            downloadUrl,
        });

        if (!result.ok) {
            setStatus("idle");
            setServerError(result.message);
            return;
        }

        reset();
        setStatus("success");
        await onSuccess?.(values);
    };

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-col gap-4"
            >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                        <label
                            htmlFor="res-first-name"
                            className="text-xs font-bold tracking-wide text-primary uppercase"
                        >
                            First Name *
                        </label>
                        <input
                            id="res-first-name"
                            type="text"
                            aria-invalid={Boolean(errors.firstName)}
                            placeholder="John"
                            {...register("firstName")}
                            className="h-10 rounded-md border border-input bg-background px-3 text-sm text-primary focus:border-primary focus:outline-none"
                        />
                        {errors.firstName && (
                            <p role="alert" className="text-xs text-destructive">
                                {errors.firstName.message}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <label
                            htmlFor="res-last-name"
                            className="text-xs font-bold tracking-wide text-primary uppercase"
                        >
                            Last Name *
                        </label>
                        <input
                            id="res-last-name"
                            type="text"
                            aria-invalid={Boolean(errors.lastName)}
                            placeholder="Doe"
                            {...register("lastName")}
                            className="h-10 rounded-md border border-input bg-background px-3 text-sm text-primary focus:border-primary focus:outline-none"
                        />
                        {errors.lastName && (
                            <p role="alert" className="text-xs text-destructive">
                                {errors.lastName.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <label
                        htmlFor="res-country"
                        className="text-xs font-bold tracking-wide text-primary uppercase"
                    >
                        Country
                    </label>
                    <input
                        id="res-country"
                        type="text"
                        placeholder="United Kingdom"
                        {...register("country")}
                        className="h-10 rounded-md border border-input bg-background px-3 text-sm text-primary focus:border-primary focus:outline-none"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label
                        htmlFor="res-email"
                        className="text-xs font-bold tracking-wide text-primary uppercase"
                    >
                        Email *
                    </label>
                    <input
                        id="res-email"
                        type="email"
                        aria-invalid={Boolean(errors.email)}
                        placeholder="sample@email.com"
                        {...register("email")}
                        className="h-10 rounded-md border border-input bg-background px-3 text-sm text-primary focus:border-primary focus:outline-none"
                    />
                    {errors.email && (
                        <p role="alert" className="text-xs text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {serverError && (
                    <p
                        role="alert"
                        className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
                    >
                        {serverError}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 h-11 w-full cursor-pointer rounded-md bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-brand-light hover:text-primary disabled:opacity-60"
                >
                    {submitLabel}
                </button>
            </form>

            <FormStatusOverlay
                status={status}
                submittingMessage="Unlocking your resource..."
                successTitle="Your Resource Is Ready!"
                successMessage={
                    resourceTitle
                        ? `You're subscribed and we've emailed a copy to you. Click below to download "${resourceTitle}".`
                        : "You're subscribed and your resource is ready to download."
                }
                successAction={
                    downloadUrl ? (
                        <a
                            href={downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                                trackFreeResourceDownload({
                                    resourceTitle:
                                        resourceTitle || "Free Resource",
                                    fileUrl: downloadUrl,
                                    sourceLocation: "resource_unlock_popup",
                                })
                            }
                            className="inline-flex items-center gap-2 rounded-md border border-secondary bg-brand-light px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
                        >
                            <Download className="size-4" aria-hidden="true" />
                            <span>Download PDF Now</span>
                        </a>
                    ) : undefined
                }
                onCloseSuccess={() => setStatus("idle")}
            />
        </>
    );
}
