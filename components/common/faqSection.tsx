"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { H2, P } from "@/components/common/typography";
import { cn } from "@/lib/utils";

export type FaqItem = {
    question: string;
    answer: string;
};

export type FaqSectionProps = {
    title: string;
    description: string;
    items: FaqItem[];
};

export default function FaqSection({ faq }: { faq: FaqSectionProps }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="w-full bg-background py-14 lg:py-24">
            <div className="mx-auto flex w-full max-w-350 flex-col items-center gap-10 px-2.5 md:px-5">
                <div className="flex flex-col items-center gap-3 text-center">
                    <H2 className="max-w-242.5 text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                        {faq.title}
                    </H2>
                    <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                        {faq.description}
                    </P>
                </div>

                <div className="w-full max-w-250 divide-y divide-border border border-border">
                    {faq.items.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div key={item.question}>
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() =>
                                        setOpenIndex(isOpen ? null : index)
                                    }
                                    className={cn(
                                        "flex w-full cursor-pointer items-center gap-3 px-5 py-4 text-left text-base font-semibold text-primary transition-colors sm:text-lg",
                                        isOpen
                                            ? "bg-brand-light"
                                            : "bg-accent hover:bg-sky-50"
                                    )}
                                >
                                    {isOpen ? (
                                        <Minus
                                            className="size-4 shrink-0"
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Plus
                                            className="size-4 shrink-0"
                                            aria-hidden="true"
                                        />
                                    )}
                                    <span>{item.question}</span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: "auto",
                                                opacity: 1,
                                            }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{
                                                duration: 0.2,
                                                ease: "easeInOut",
                                            }}
                                            className="overflow-hidden bg-background"
                                        >
                                            <div className="px-5 py-4">
                                                <P className="max-w-175 text-base leading-normal font-normal text-foreground">
                                                    {item.answer}
                                                </P>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
