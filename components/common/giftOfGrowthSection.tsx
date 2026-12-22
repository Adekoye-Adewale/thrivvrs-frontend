"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Gift, Sparkles } from "lucide-react";
import { H1, H2, H3, P } from "@/components/common/typography";
import { GiftOfGrowthClaimForm } from "@/components/forms";
import { cn } from "@/lib/utils";

export type GiftOfGrowthProps = {
    eyebrow: string;
    title: string;
    description: string;
    unwrapLabel: string;
    giftPrompt: string;
    reveal: {
        badge: string;
        title: string;
        description: string;
        highlights: string[];
        termsTitle: string;
        terms: { heading: string; body: string }[];
    };
    holidayNotice: string;
    form: {
        title: string;
        description: string;
        interestOptions: string[];
        consentLabel: string;
        submitLabel: string;
        campaignCode: string;
        privacyNoticeHref: string;
    };
};

export default function GiftOfGrowthSection({
    content,
}: {
    content: GiftOfGrowthProps;
}) {
    const [unwrapped, setUnwrapped] = useState(false);
    const [termsOpen, setTermsOpen] = useState(false);

    return (
        <main className="w-full bg-background">
            {/* Hero & Interactive Gift Box */}
            <section className="w-full py-16 lg:py-24">
                <div className="mx-auto grid w-full max-w-350 grid-cols-1 items-center gap-10 px-4 md:px-6 lg:grid-cols-2">
                    <div className="flex flex-col items-start gap-5">
                        <P className="text-xs font-bold tracking-widest text-secondary uppercase">
                            {content.eyebrow}
                        </P>
                        <H1 className="max-w-lg text-4xl leading-tight font-extrabold tracking-tight text-primary sm:text-5xl">
                            {content.title}
                        </H1>
                        <P className="text-base text-primary/90 sm:text-lg">
                            {content.description}
                        </P>
                        <button
                            type="button"
                            aria-expanded={unwrapped}
                            onClick={() => setUnwrapped(true)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-primary bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[4px_4px_0_#97e4ff] transition-all duration-300 hover:bg-brand-light hover:text-primary"
                        >
                            <span>{content.unwrapLabel}</span>
                            <ArrowUpRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </button>
                    </div>

                    <button
                        type="button"
                        aria-expanded={unwrapped}
                        onClick={() => setUnwrapped(true)}
                        className="group flex min-h-72 w-full cursor-pointer flex-col items-center justify-center gap-5 rounded-xl border border-border bg-accent p-10 text-center transition-all duration-300 hover:border-secondary hover:bg-brand-tint/40"
                    >
                        <motion.div
                            animate={
                                unwrapped
                                    ? { scale: 1.08, rotate: [0, -6, 6, 0] }
                                    : { y: [0, -6, 0] }
                            }
                            transition={{ duration: 0.5 }}
                            className="flex size-28 items-center justify-center rounded-2xl bg-linear-to-br from-brand-light to-secondary text-primary shadow-xl shadow-secondary/25"
                        >
                            {unwrapped ? (
                                <Sparkles
                                    className="size-12 text-primary"
                                    aria-hidden="true"
                                />
                            ) : (
                                <Gift
                                    className="size-12 text-primary"
                                    aria-hidden="true"
                                />
                            )}
                        </motion.div>
                        <P className="text-sm font-medium text-brand-muted group-hover:text-primary">
                            {unwrapped
                                ? content.reveal.title
                                : content.giftPrompt}
                        </P>
                    </button>
                </div>

                {/* Unwrapped Reveal Panel */}
                <AnimatePresence initial={false}>
                    {unwrapped && (
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.3 }}
                            className="mx-auto mt-12 w-full max-w-3xl px-4 md:px-6"
                        >
                            <div className="flex flex-col gap-5 rounded-xl border border-secondary/40 bg-brand-tint/50 p-6 sm:p-8">
                                <P className="text-xs font-bold tracking-widest text-secondary uppercase">
                                    {content.reveal.badge}
                                </P>
                                <H2 className="text-2xl font-extrabold text-primary sm:text-3xl">
                                    {content.reveal.title}
                                </H2>
                                <P className="text-base text-primary sm:text-lg">
                                    {content.reveal.description}
                                </P>
                                <ul className="flex flex-col gap-2 text-sm font-medium text-primary sm:text-base">
                                    {content.reveal.highlights.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-2.5"
                                        >
                                            <span
                                                className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary"
                                                aria-hidden="true"
                                            />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="border-t border-primary/10 pt-4">
                                    <button
                                        type="button"
                                        aria-expanded={termsOpen}
                                        onClick={() =>
                                            setTermsOpen((prev) => !prev)
                                        }
                                        className="flex w-full cursor-pointer items-center justify-between text-left text-sm font-bold text-primary"
                                    >
                                        <span>{content.reveal.termsTitle}</span>
                                        <ChevronDown
                                            className={cn(
                                                "size-4 transition-transform duration-200",
                                                termsOpen && "rotate-180"
                                            )}
                                            aria-hidden="true"
                                        />
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {termsOpen && (
                                            <motion.div
                                                initial={{
                                                    height: 0,
                                                    opacity: 0,
                                                }}
                                                animate={{
                                                    height: "auto",
                                                    opacity: 1,
                                                }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="mt-4 flex flex-col gap-4">
                                                    {content.reveal.terms.map(
                                                        (term) => (
                                                            <div
                                                                key={
                                                                    term.heading
                                                                }
                                                                className="flex flex-col gap-1"
                                                            >
                                                                <H3 className="text-sm font-bold text-primary">
                                                                    {
                                                                        term.heading
                                                                    }
                                                                </H3>
                                                                <P className="text-sm leading-relaxed text-primary/85">
                                                                    {term.body}
                                                                </P>
                                                            </div>
                                                        )
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* Holiday Notice + Claim Form */}
            <section className="w-full pb-20 lg:pb-24">
                <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 md:px-6">
                    <P className="text-center text-xs text-brand-muted sm:text-sm">
                        {content.holidayNotice}
                    </P>

                    <div className="flex flex-col gap-2">
                        <H2 className="text-2xl font-extrabold text-primary sm:text-3xl">
                            {content.form.title}
                        </H2>
                        <P className="text-sm text-primary/85 sm:text-base">
                            {content.form.description}
                        </P>
                    </div>

                    <GiftOfGrowthClaimForm
                        interestOptions={content.form.interestOptions}
                        consentLabel={content.form.consentLabel}
                        submitLabel={content.form.submitLabel}
                        campaignCode={content.form.campaignCode}
                    />

                    <P className="text-center text-xs text-brand-muted">
                        We use your information to manage your gift claim and
                        follow up with you. Marketing updates are optional. Read
                        our{" "}
                        <Link
                            href={content.form.privacyNoticeHref}
                            className="underline underline-offset-4 transition-colors hover:text-primary"
                        >
                            Privacy Notice
                        </Link>
                        .
                    </P>
                </div>
            </section>
        </main>
    );
}
