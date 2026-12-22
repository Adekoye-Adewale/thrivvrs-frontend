"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { P } from "@/components/common/typography";

export type FormOverlayStatus = "idle" | "submitting" | "success";

export interface FormStatusOverlayProps {
    status: FormOverlayStatus;
    submittingMessage?: string;
    successTitle?: string;
    successMessage?: string;
    successAction?: ReactNode;
    onCloseSuccess: () => void;
}

export function FormStatusOverlay({
    status,
    submittingMessage = "Submitting your request...",
    successTitle = "Submission Successful",
    successMessage = "Thank you! Your submission has been received.",
    successAction,
    onCloseSuccess,
}: FormStatusOverlayProps) {
    return (
        <AnimatePresence>
            {status === "submitting" && (
                <motion.div
                    key="submitting-overlay"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4 backdrop-blur-sm"
                >
                    <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-white px-8 py-7 text-center shadow-2xl">
                        <Loader2
                            className="size-10 animate-spin text-secondary"
                            aria-hidden="true"
                        />
                        <P className="text-base font-semibold text-primary">
                            {submittingMessage}
                        </P>
                    </div>
                </motion.div>
            )}

            {status === "success" && (
                <motion.div
                    key="success-popup"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="form-success-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 8 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="relative flex w-full max-w-md flex-col items-center gap-4 rounded-xl border border-border bg-white p-7 text-center shadow-2xl sm:p-8"
                    >
                        <button
                            type="button"
                            onClick={onCloseSuccess}
                            aria-label="Close success popup"
                            className="absolute top-4 right-4 cursor-pointer rounded-md p-1.5 text-brand-muted transition-colors hover:bg-accent hover:text-primary"
                        >
                            <X className="size-5" aria-hidden="true" />
                        </button>

                        <div className="flex size-14 items-center justify-center rounded-full bg-brand-tint text-primary">
                            <CheckCircle2
                                className="size-8 text-secondary"
                                aria-hidden="true"
                            />
                        </div>

                        <h2
                            id="form-success-title"
                            className="text-2xl font-extrabold text-primary"
                        >
                            {successTitle}
                        </h2>

                        <P className="text-sm leading-relaxed text-brand-muted sm:text-base">
                            {successMessage}
                        </P>

                        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                            {successAction}
                            <button
                                type="button"
                                onClick={onCloseSuccess}
                                className="cursor-pointer rounded-md border border-primary bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-brand-light hover:text-primary"
                            >
                                Done
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
