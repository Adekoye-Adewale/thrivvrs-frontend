import Image from "next/image";
import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import { H2, H3, P } from "@/components/common/typography";
import { cn } from "@/lib/utils";

export type GridCardItem = {
    badge?: string;
    title?: string;
    description?: string;
    bullets?: string[];
    cta?: CtaItem;
    image?: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
};

export type CardsGridSectionProps = {
    id?: string;
    title?: string;
    description?: string;
    cta?: CtaItem[];
    columns?: 2 | 3 | 4;
    theme?: "light" | "surface" | "light-blue" | "brand-light";
    cardVariant?: "white" | "tinted";
    cards: GridCardItem[];
};

const gridColsMap = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
} as const;

const sectionThemeMap = {
    light: "bg-background",
    surface: "bg-accent",
    "light-blue": "bg-brand-tint",
    "brand-light": "bg-brand-light",
} as const;

export default function CardsGridSection({
    section,
}: {
    section: CardsGridSectionProps;
}) {
    const columns = section.columns ?? 2;
    const theme = section.theme ?? "light";
    const isTintedCard = section.cardVariant === "tinted";

    return (
        <section
            id={section.id}
            className={cn("w-full py-20 lg:py-24", sectionThemeMap[theme])}
        >
            <div className="mx-auto flex w-full max-w-350 flex-col items-center gap-10 px-2.5 md:px-5">
                {(section.title || section.description || section.cta) && (
                    <div className="flex flex-col items-center gap-4 text-center">
                        {section.title && (
                            <H2 className="max-w-242.5 text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                                {section.title}
                            </H2>
                        )}
                        {section.description && (
                            <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                                {section.description}
                            </P>
                        )}
                        {section.cta && section.cta.length > 0 && (
                            <div className="mt-1 flex flex-col items-center gap-4 sm:flex-row">
                                {section.cta.map((item) => (
                                    <CtaLink
                                        key={item.slug}
                                        href={item.slug}
                                        variant={item.type}
                                        isExternal={item.isExternal}
                                    >
                                        {item.title}
                                    </CtaLink>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <div
                    className={cn(
                        "grid w-full grid-cols-1 gap-6",
                        gridColsMap[columns]
                    )}
                >
                    {section.cards.map((card, index) => (
                        <article
                            key={card.title ?? card.badge ?? index}
                            className={cn(
                                "flex h-full flex-col justify-between gap-5 rounded-lg p-6 lg:p-8",
                                isTintedCard
                                    ? "bg-brand-light text-center transition-colors duration-300 hover:bg-secondary/30"
                                    : "bg-white shadow-md shadow-black/5"
                            )}
                        >
                            <div className="flex flex-col gap-3">
                                {card.image && (
                                    <Image
                                        src={card.image.src}
                                        alt={card.image.alt}
                                        width={card.image.width}
                                        height={card.image.height}
                                        sizes="(min-width: 1024px) 50vw, 100vw"
                                        className="mb-2 h-auto w-full rounded-md object-cover"
                                    />
                                )}
                                {card.badge && (
                                    <span className="text-2xl font-extrabold text-secondary">
                                        {card.badge}
                                    </span>
                                )}
                                {card.title && (
                                    <H3 className="text-xl leading-snug font-extrabold text-primary sm:text-2xl">
                                        {card.title}
                                    </H3>
                                )}
                                {card.description && (
                                    <P className="text-base leading-normal font-normal text-primary">
                                        {card.description}
                                    </P>
                                )}
                                {card.bullets && card.bullets.length > 0 && (
                                    <ul className="mt-1 flex flex-col gap-2 border-y border-border py-4 text-left text-base leading-normal text-primary">
                                        {card.bullets.map((bullet) => (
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
                            </div>
                            {card.cta && (
                                <div>
                                    <CtaLink
                                        href={card.cta.slug}
                                        variant={card.cta.type}
                                        isExternal={card.cta.isExternal}
                                    >
                                        {card.cta.title}
                                    </CtaLink>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
