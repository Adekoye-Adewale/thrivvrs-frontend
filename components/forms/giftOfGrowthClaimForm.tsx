"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitFormRequest } from "@/lib/forms/submitForm";
import {
    FormStatusOverlay,
    type FormOverlayStatus,
} from "./formStatusOverlay";
import {
    giftOfGrowthClaimSchema,
    type GiftOfGrowthClaimValues,
} from "./schemas";

export interface GiftOfGrowthClaimFormProps {
    interestOptions: string[];
    consentLabel: string;
    submitLabel: string;
    campaignCode: string;
    onValidSubmit?: (values: GiftOfGrowthClaimValues) => void | Promise<void>;
}

export function GiftOfGrowthClaimForm({
    interestOptions,
    consentLabel,
    submitLabel,
    campaignCode,
    onValidSubmit,
}: GiftOfGrowthClaimFormProps) {
    const [status, setStatus] = useState<FormOverlayStatus>("idle");
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<GiftOfGrowthClaimValues>({
        resolver: zodResolver(giftOfGrowthClaimSchema),
        defaultValues: {
            fullName: "",
            email: "",
            interest: interestOptions[0] ?? "",
            consent: false,
            campaignCode,
        },
    });

    const onSubmit = async (values: GiftOfGrowthClaimValues) => {
        setServerError(null);
        setStatus("submitting");

        const result = await submitFormRequest({
            formType: "gift-of-growth",
            fullName: values.fullName,
            email: values.email,
            interest: values.interest,
            consent: values.consent,
            campaignCode: values.campaignCode,
        });

        if (!result.ok) {
            setStatus("idle");
            setServerError(result.message);
            return;
        }

        await onValidSubmit?.(values);
        reset({
            fullName: "",
            email: "",
            interest: interestOptions[0] ?? "",
            consent: false,
            campaignCode,
        });
        setStatus("success");
    };

    const clearError = () => {
        if (serverError) setServerError(null);
    };

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-col gap-4"
            >
                <input type="hidden" {...register("campaignCode")} />

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="gift-full-name"
                        className="text-sm font-medium text-primary"
                    >
                        Full name <span className="text-destructive">*</span>
                    </label>
                    <input
                        id="gift-full-name"
                        type="text"
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="Your full name"
                        {...register("fullName", { onChange: clearError })}
                        className="h-11 rounded-md border border-border bg-background px-3.5 text-sm text-primary placeholder:text-brand-soft focus:border-primary focus:outline-none"
                    />
                    {errors.fullName && (
                        <p role="alert" className="text-xs text-destructive">
                            {errors.fullName.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="gift-email"
                        className="text-sm font-medium text-primary"
                    >
                        Email address{" "}
                        <span className="text-destructive">*</span>
                    </label>
                    <input
                        id="gift-email"
                        type="email"
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        {...register("email", { onChange: clearError })}
                        className="h-11 rounded-md border border-border bg-background px-3.5 text-sm text-primary placeholder:text-brand-soft focus:border-primary focus:outline-none"
                    />
                    {errors.email && (
                        <p role="alert" className="text-xs text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="gift-interest"
                        className="text-sm font-medium text-primary"
                    >
                        Which area interests you? (optional)
                    </label>
                    <select
                        id="gift-interest"
                        {...register("interest")}
                        className="h-11 rounded-md border border-border bg-background px-3.5 text-sm text-primary focus:border-primary focus:outline-none"
                    >
                        {interestOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 text-sm text-primary">
                    <input
                        type="checkbox"
                        {...register("consent")}
                        className="mt-1 size-4 accent-primary"
                    />
                    <span>{consentLabel}</span>
                </label>

                {serverError && (
                    <p
                        role="alert"
                        className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive"
                    >
                        {serverError}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 h-12 w-full cursor-pointer rounded-md border border-primary bg-brand-light text-sm font-bold tracking-wide text-primary shadow-[4px_4px_0_#001321] transition-all duration-300 hover:bg-primary hover:text-brand-light disabled:opacity-60"
                >
                    {submitLabel}
                </button>
            </form>

            <FormStatusOverlay
                status={status}
                submittingMessage="Submitting your 2027 Growth Gift claim..."
                successTitle="Your Gift Is Claimed!"
                successMessage="Your 2027 Growth Gift claim has been recorded and a confirmation email is on its way. Our team will follow up from 4 January 2027."
                onCloseSuccess={() => setStatus("idle")}
            />
        </>
    );
}
