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
    footerNewsletterSchema,
    type FooterNewsletterValues,
} from "./schemas";

export interface FooterNewsletterFormProps {
    placeholder: string;
    submitLabel: string;
    onValidSubmit?: (values: FooterNewsletterValues) => void | Promise<void>;
}

export function FooterNewsletterForm({
    placeholder,
    submitLabel,
    onValidSubmit,
}: FooterNewsletterFormProps) {
    const [status, setStatus] = useState<FormOverlayStatus>("idle");
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FooterNewsletterValues>({
        resolver: zodResolver(footerNewsletterSchema),
        defaultValues: { email: "" },
    });

    const onSubmit = async (values: FooterNewsletterValues) => {
        setServerError(null);
        setStatus("submitting");

        const result = await submitFormRequest({
            formType: "footer-newsletter",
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

    return (
        <div className="flex w-full flex-col gap-2">
            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex w-full flex-col gap-2 sm:flex-row sm:gap-0"
            >
                <label htmlFor="footer-email" className="sr-only">
                    Email address
                </label>
                <input
                    id="footer-email"
                    type="email"
                    aria-invalid={Boolean(errors.email)}
                    placeholder={placeholder}
                    {...register("email", {
                        onChange: () => {
                            if (serverError) setServerError(null);
                        },
                    })}
                    className="h-11 flex-1 border border-neutral-700 bg-neutral-900 px-3.5 text-sm text-white placeholder:text-neutral-500 focus:border-brand-light focus:outline-none sm:rounded-l-sm"
                />
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-11 shrink-0 cursor-pointer bg-brand-light px-6 text-sm font-medium text-primary transition-colors hover:bg-secondary disabled:opacity-60 sm:rounded-r-sm"
                >
                    {submitLabel}
                </button>
            </form>

            {errors.email && (
                <p role="alert" className="text-xs text-red-400">
                    {errors.email.message}
                </p>
            )}
            {serverError && !errors.email && (
                <p role="alert" className="text-xs text-red-400">
                    {serverError}
                </p>
            )}

            <FormStatusOverlay
                status={status}
                submittingMessage="Subscribing you to Thrivvrs updates..."
                successTitle="You're Subscribed!"
                successMessage="Thanks for subscribing to Thrivvrs updates. Check your inbox for a confirmation email."
                onCloseSuccess={() => setStatus("idle")}
            />
        </div>
    );
}
