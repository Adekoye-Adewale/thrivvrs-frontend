import { Banknote, Compass, FileDown } from "lucide-react";
import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import { H1, H3, P } from "@/components/common/typography";

export type ResourceTierCard = {
    icon: "free" | "paid" | "paths";
    title: string;
    description: string;
    cta?: CtaItem;
};

export type ResourceTiersHeroProps = {
    title: string;
    description: string;
    tiers: ResourceTierCard[];
};

function TierIcon({ icon }: { icon: ResourceTierCard["icon"] }) {
    if (icon === "free") {
        return <FileDown className="size-8 text-primary" aria-hidden="true" />;
    }
    if (icon === "paid") {
        return <Banknote className="size-8 text-primary" aria-hidden="true" />;
    }
    return <Compass className="size-8 text-primary" aria-hidden="true" />;
}

export default function ResourceTiersHeroSection({
    section,
}: {
    section: ResourceTiersHeroProps;
}) {
    return (
        <section className="w-full bg-brand-tint py-20 lg:py-24">
            <div className="mx-auto flex w-full max-w-350 flex-col items-center gap-12 px-2.5 text-center md:px-5">
                <div className="flex flex-col items-center gap-4">
                    <H1 className="max-w-242.5 text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                        {section.title}
                    </H1>
                    <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                        {section.description}
                    </P>
                </div>

                <div className="grid w-full max-w-250 grid-cols-1 gap-6 md:grid-cols-3">
                    {section.tiers.map((tier) => (
                        <article
                            key={tier.title}
                            className="flex flex-col items-center gap-3 rounded-lg p-6 text-center transition-colors duration-300 hover:bg-white/60"
                        >
                            <TierIcon icon={tier.icon} />
                            <H3 className="text-lg font-black text-primary">
                                {tier.title}
                            </H3>
                            <P className="max-w-60 text-base leading-normal font-normal text-primary">
                                {tier.description}
                            </P>
                            {tier.cta && (
                                <div className="mt-1">
                                    <CtaLink
                                        href={tier.cta.slug}
                                        variant={tier.cta.type}
                                        isExternal={tier.cta.isExternal}
                                        tracking={tier.cta.tracking}
                                    >
                                        {tier.cta.title}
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
