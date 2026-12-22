import { Star } from "lucide-react";
import { H2, P } from "@/components/common/typography";

export type TestimonialCardItem = {
    quote: string;
    authorName: string;
    authorRole: string;
    rating?: number;
};

export type TestimonialsGridSectionProps = {
    title: string;
    description: string;
    items: TestimonialCardItem[];
};

export default function TestimonialsGridSection({
    section,
}: {
    section: TestimonialsGridSectionProps;
}) {
    return (
        <section className="w-full bg-accent py-20 lg:py-24">
            <div className="mx-auto flex w-full max-w-350 flex-col items-center gap-10 px-2.5 md:px-5">
                <div className="flex flex-col items-center gap-3 text-center">
                    <H2 className="max-w-242.5 text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                        {section.title}
                    </H2>
                    <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                        {section.description}
                    </P>
                </div>

                <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
                    {section.items.map((item) => {
                        const rating = item.rating ?? 5;
                        return (
                            <article
                                key={item.authorName}
                                className="flex h-full flex-col justify-between gap-6 rounded-lg bg-white p-6 shadow-md shadow-black/5 lg:p-8"
                            >
                                <div className="flex flex-col gap-4">
                                    <div
                                        className="flex items-center gap-1"
                                        aria-label={`${rating} out of 5 stars`}
                                    >
                                        {Array.from({ length: rating }).map(
                                            (_, index) => (
                                                <Star
                                                    key={index}
                                                    className="size-4 fill-amber-400 text-amber-400"
                                                    aria-hidden="true"
                                                />
                                            )
                                        )}
                                    </div>
                                    <P className="text-base leading-relaxed font-normal text-primary">
                                        {item.quote}
                                    </P>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                    <P className="text-xs font-bold text-primary">
                                        {item.authorRole}
                                    </P>
                                    <P className="text-sm font-normal text-brand-muted">
                                        {item.authorName}
                                    </P>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
