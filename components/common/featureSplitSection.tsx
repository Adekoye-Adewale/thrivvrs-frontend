import Image from "next/image";
import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import { H2, P } from "@/components/common/typography";
import { cn } from "@/lib/utils";

export type FeatureSplitSectionProps = {
    id?: string;
    eyebrow?: string;
    title: string;
    description: string;
    secondaryDescription?: string;
    bullets?: string[];
    imagePosition?: "left" | "right";
    theme?: "light" | "gradient";
    framedImage?: boolean;
    cta?: CtaItem[];
    image: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
};

export default function FeatureSplitSection({
    section,
}: {
    section: FeatureSplitSectionProps;
}) {
    const isLeft = section.imagePosition === "left";
    const isGradient = section.theme === "gradient";

    return (
        <section
            id={section.id}
            className={cn(
                "w-full py-20 lg:py-24",
                isGradient
                    ? "bg-linear-to-br from-white to-neutral-200"
                    : "bg-background"
            )}
        >
            <div
                className={cn(
                    "mx-auto flex w-full max-w-350 flex-col items-center justify-between gap-10 px-2.5 md:px-5",
                    isLeft ? "lg:flex-row-reverse" : "lg:flex-row"
                )}
            >
                <div className="flex w-full flex-col items-center gap-4 text-center lg:w-1/2 lg:items-start lg:text-left">
                    {section.eyebrow && (
                        <P className="text-sm font-semibold text-brand-muted sm:text-base">
                            {section.eyebrow}
                        </P>
                    )}
                    <H2 className="max-w-175 text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                        {section.title}
                    </H2>
                    <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                        {section.description}
                    </P>
                    {section.secondaryDescription && (
                        <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                            {section.secondaryDescription}
                        </P>
                    )}
                    {section.bullets && section.bullets.length > 0 && (
                        <ul className="flex max-w-175 flex-col gap-2 text-left text-base leading-normal text-primary">
                            {section.bullets.map((bullet) => (
                                <li
                                    key={bullet}
                                    className="flex items-start gap-2.5"
                                >
                                    <span
                                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                                        aria-hidden="true"
                                    />
                                    <span>{bullet}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                    {section.cta && section.cta.length > 0 && (
                        <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
                            {section.cta.map((item) => (
                                <CtaLink
                                    key={item.slug}
                                    href={item.slug}
                                    variant={item.type}
                                    isExternal={item.isExternal}
                                    tracking={item.tracking}
                                >
                                    {item.title}
                                </CtaLink>
                            ))}
                        </div>
                    )}
                </div>

                <div className="w-full lg:w-1/2">
                    <Image
                        src={section.image.src}
                        alt={section.image.alt}
                        width={section.image.width}
                        height={section.image.height}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className={cn(
                            "h-auto w-full object-cover",
                            section.framedImage === false
                                ? "rounded-lg bg-white p-3 shadow-lg shadow-black/10"
                                : "rounded-xl border-15 border-primary"
                        )}
                    />
                </div>
            </div>
        </section>
    );
}
