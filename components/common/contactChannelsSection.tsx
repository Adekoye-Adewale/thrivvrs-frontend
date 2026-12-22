import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import { H2, H3 } from "@/components/common/typography";

export type ContactEmailCard = {
    title: string;
    email: string;
};

export type ContactActionCard = {
    title: string;
    cta: CtaItem;
};

export type ContactChannelsSectionProps = {
    titleLines: string[];
    emailCards: ContactEmailCard[];
    actionCards: ContactActionCard[];
};

export default function ContactChannelsSection({
    section,
}: {
    section: ContactChannelsSectionProps;
}) {
    return (
        <section className="w-full bg-accent py-20 lg:py-24">
            <div className="mx-auto flex w-full max-w-250 flex-col items-center gap-10 px-2.5 md:px-5">
                <H2 className="text-center text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                    {section.titleLines.map((line) => (
                        <span key={line} className="block">
                            {line}
                        </span>
                    ))}
                </H2>

                <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
                    {section.emailCards.map((card) => (
                        <article
                            key={card.email}
                            className="flex flex-col items-center justify-center gap-2.5 bg-white p-6 text-center transition-colors duration-300 hover:bg-brand-tint/40"
                        >
                            <H3 className="text-xl leading-snug font-black text-primary sm:text-2xl">
                                {card.title}
                            </H3>
                            <a
                                href={`mailto:${card.email}`}
                                className="text-base font-normal text-primary transition-colors hover:text-secondary"
                            >
                                {card.email}
                            </a>
                        </article>
                    ))}
                </div>

                <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
                    {section.actionCards.map((card) => (
                        <article
                            key={card.title}
                            className="flex flex-col items-center justify-center gap-3 bg-white p-6 text-center transition-colors duration-300 hover:bg-brand-tint/40"
                        >
                            <H3 className="text-xl leading-snug font-black text-primary sm:text-2xl">
                                {card.title}
                            </H3>
                            <CtaLink
                                href={card.cta.slug}
                                variant={card.cta.type}
                                isExternal={card.cta.isExternal}
                            >
                                {card.cta.title}
                            </CtaLink>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
