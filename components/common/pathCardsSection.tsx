import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import { H2, H3, P } from "@/components/common/typography";

export type PathCardItem = {
    title: string;
    description: string;
    cta?: CtaItem;
};

export type PathCardsSectionProps = {
    title: string;
    cards: PathCardItem[];
};

export default function PathCardsSection({
    section,
}: {
    section: PathCardsSectionProps;
}) {
    return (
        <section className="w-full bg-linear-to-br from-white to-neutral-200 py-20 lg:py-24">
            <div className="mx-auto grid w-full max-w-350 grid-cols-1 items-start gap-8 px-2.5 md:px-5 lg:grid-cols-3 lg:gap-10">
                <div className="text-center lg:text-left">
                    <H2 className="text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                        {section.title}
                    </H2>
                </div>

                {section.cards.map((card) => (
                    <article
                        key={card.title}
                        className="flex h-full flex-col justify-between gap-6 rounded-lg bg-white p-6 shadow-lg shadow-black/10 lg:p-8"
                    >
                        <div className="flex flex-col gap-4">
                            <H3 className="text-2xl leading-tight font-black text-primary sm:text-3xl">
                                {card.title}
                            </H3>
                            <P className="text-base leading-normal font-normal text-primary sm:text-lg">
                                {card.description}
                            </P>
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
        </section>
    );
}
