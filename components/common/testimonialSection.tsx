import Image from "next/image";
import { Star } from "lucide-react";
import { P } from "@/components/common/typography";

export type TestimonialSectionProps = {
    quote: string;
    authorName: string;
    authorRole: string;
    rating?: number;
    image: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
};

export default function TestimonialSection({
    testimonial,
}: {
    testimonial: TestimonialSectionProps;
}) {
    const rating = testimonial.rating ?? 5;

    return (
        <section className="w-full bg-linear-to-br from-white to-neutral-200 py-20 lg:py-24">
            <div className="mx-auto flex w-full max-w-350 flex-col-reverse items-center justify-between gap-10 px-2.5 md:px-5 lg:flex-row">
                <div className="w-full lg:w-1/2">
                    <Image
                        src={testimonial.image.src}
                        alt={testimonial.image.alt}
                        width={testimonial.image.width}
                        height={testimonial.image.height}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="h-auto w-full rounded-xl border-15 border-primary object-cover"
                    />
                </div>

                <div className="flex w-full flex-col gap-5 lg:w-1/2">
                    <div
                        className="flex items-center gap-1.5"
                        aria-label={`${rating} out of 5 stars`}
                    >
                        {Array.from({ length: rating }).map((_, index) => (
                            <Star
                                key={index}
                                className="size-5 fill-amber-400 text-amber-400"
                                aria-hidden="true"
                            />
                        ))}
                    </div>

                    <blockquote className="max-w-175 text-2xl leading-snug font-semibold text-primary sm:text-3xl">
                        {testimonial.quote}
                    </blockquote>

                    <div className="flex flex-col gap-0.5">
                        <P className="text-base font-bold text-primary">
                            {testimonial.authorName}
                        </P>
                        <P className="text-sm font-normal text-brand-muted">
                            {testimonial.authorRole}
                        </P>
                    </div>
                </div>
            </div>
        </section>
    );
}
