"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitFormRequest } from "@/lib/forms/submitForm";
import {
    FormStatusOverlay,
    type FormOverlayStatus,
} from "./formStatusOverlay";
import { newsletterSchema, type NewsletterValues } from "./schemas";

export interface NewsletterFormProps {
    submitLabel: string;
    successMessage: string;
    onValidSubmit?: (values: NewsletterValues) => void | Promise<void>;
}

export function NewsletterForm({
    submitLabel,
    successMessage,
    onValidSubmit,
}: NewsletterFormProps) {
    const [status, setStatus] = useState<FormOverlayStatus>("idle");
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<NewsletterValues>({
        resolver: zodResolver(newsletterSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
        },
    });

    const onSubmit = async (values: NewsletterValues) => {
        setServerError(null);
        setStatus("submitting");

        const result = await submitFormRequest({
            formType: "newsletter",
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
        });

        if (!result.ok) {
            setStatus("idle");
            setServerError(result.message);
            return;
        }

        await onValidSubmit?.(values);
        reset();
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
                className="flex w-full flex-col gap-5"
            >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="newsletter-first-name"
                            className="text-sm font-medium text-primary"
                        >
                            First Name
                        </label>
                        <input
                            id="newsletter-first-name"
                            type="text"
                            aria-invalid={Boolean(errors.firstName)}
                            placeholder="Jane"
                            {...register("firstName", { onChange: clearError })}
                            className="h-11 rounded-md border border-primary/40 bg-background px-3.5 text-sm text-primary placeholder:text-brand-soft focus:border-primary focus:outline-none"
                        />
                        {errors.firstName && (
                            <p role="alert" className="text-xs text-destructive">
                                {errors.firstName.message}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="newsletter-last-name"
                            className="text-sm font-medium text-primary"
                        >
                            Last Name
                        </label>
                        <input
                            id="newsletter-last-name"
                            type="text"
                            aria-invalid={Boolean(errors.lastName)}
                            placeholder="Doe"
                            {...register("lastName", { onChange: clearError })}
                            className="h-11 rounded-md border border-primary/40 bg-background px-3.5 text-sm text-primary placeholder:text-brand-soft focus:border-primary focus:outline-none"
                        />
                        {errors.lastName && (
                            <p role="alert" className="text-xs text-destructive">
                                {errors.lastName.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="newsletter-email"
                        className="text-sm font-medium text-primary"
                    >
                        Email
                    </label>
                    <input
                        id="newsletter-email"
                        type="email"
                        aria-invalid={Boolean(errors.email)}
                        placeholder="sample@email.com"
                        {...register("email", { onChange: clearError })}
                        className="h-11 rounded-md border border-primary/40 bg-background px-3.5 text-sm text-primary placeholder:text-brand-soft focus:border-primary focus:outline-none"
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
                        className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive"
                    >
                        {serverError}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 h-12 w-full cursor-pointer rounded-md border border-primary bg-brand-light text-sm font-semibold text-primary shadow-[4px_4px_0_#001321] transition-all duration-300 hover:bg-primary hover:text-brand-light disabled:opacity-60"
                >
                    {submitLabel}
                </button>
            </form>

            <FormStatusOverlay
                status={status}
                submittingMessage="Subscribing to the Thrivvrs newsletter..."
                successTitle="Welcome to Thrivvrs!"
                successMessage={successMessage}
                onCloseSuccess={() => setStatus("idle")}
            />
        </>
    );
}
