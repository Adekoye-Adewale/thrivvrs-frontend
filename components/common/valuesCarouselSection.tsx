"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { H2, H3, P } from "@/components/common/typography";
import { cn } from "@/lib/utils";

export type ValueItem = {
    title: string;
    description: string;
};

export type ValuesCarouselSectionProps = {
    title: string;
    items: ValueItem[];
};

export default function ValuesCarouselSection({
    section,
}: {
    section: ValuesCarouselSectionProps;
}) {
    const trackRef = useRef<HTMLDivElement | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const total = section.items.length;

    const getStepWidth = (track: HTMLDivElement) => {
        const firstCard = track.firstElementChild as HTMLElement | null;
        if (!firstCard) return track.clientWidth;
        const styles = window.getComputedStyle(track);
        const gap = Number.parseFloat(styles.columnGap || styles.gap || "0");
        return firstCard.offsetWidth + gap;
    };

    const scrollToIndex = (index: number) => {
        const wrappedIndex = ((index % total) + total) % total;
        setActiveIndex(wrappedIndex);

        const track = trackRef.current;
        if (!track) return;

        const step = getStepWidth(track);
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        const targetLeft = Math.min(wrappedIndex * step, maxScroll);

        track.scrollTo({
            left: targetLeft,
            behavior: "smooth",
        });
    };

    const handleScroll = () => {
        const track = trackRef.current;
        if (!track) return;

        const step = getStepWidth(track);
        if (step <= 0) return;

        const nextIndex = Math.round(track.scrollLeft / step);
        const clamped = Math.max(0, Math.min(total - 1, nextIndex));
        if (clamped !== activeIndex) {
            setActiveIndex(clamped);
        }
    };

    return (
        <section className="relative w-full overflow-hidden bg-background py-14 lg:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,19,33,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,19,33,0.03)_1px,transparent_1px)] bg-size-[48px_48px]"
            />
            <div className="relative mx-auto flex w-full max-w-350 flex-col items-center gap-8 px-2.5 md:px-5">
                <H2 className="text-center text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                    {section.title}
                </H2>

                <div className="relative w-full px-8 sm:px-10">
                    <div
                        ref={trackRef}
                        onScroll={handleScroll}
                        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        {section.items.map((item) => (
                            <article
                                key={item.title}
                                className="flex min-h-52 w-full shrink-0 snap-start flex-col justify-start gap-3 border border-neutral-300 bg-white p-6 sm:p-8 lg:min-h-56 lg:w-[calc((100%-2.5rem)/3)]"
                            >
                                <H3 className="text-2xl leading-tight font-extrabold text-primary">
                                    {item.title}
                                </H3>
                                <P className="text-base leading-normal font-normal text-primary sm:text-lg">
                                    {item.description}
                                </P>
                            </article>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => scrollToIndex(activeIndex - 1)}
                        aria-label="Previous slide"
                        className="absolute top-1/2 left-0 -translate-y-1/2 cursor-pointer rounded-full border border-border bg-white p-2 text-brand-muted shadow-sm transition-colors hover:border-primary hover:text-primary"
                    >
                        <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollToIndex(activeIndex + 1)}
                        aria-label="Next slide"
                        className="absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer rounded-full border border-border bg-white p-2 text-brand-muted shadow-sm transition-colors hover:border-primary hover:text-primary"
                    >
                        <ChevronRight className="size-5" aria-hidden="true" />
                    </button>
                </div>

                <div
                    className="flex items-center gap-2"
                    role="tablist"
                    aria-label="Carousel slides"
                >
                    {section.items.map((item, index) => (
                        <button
                            key={item.title}
                            type="button"
                            role="tab"
                            aria-selected={activeIndex === index}
                            aria-label={`Show ${item.title}`}
                            onClick={() => scrollToIndex(index)}
                            className={cn(
                                "h-2 cursor-pointer rounded-full transition-all duration-300",
                                activeIndex === index
                                    ? "w-5 bg-primary"
                                    : "w-2 bg-neutral-300 hover:bg-neutral-400"
                            )}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
