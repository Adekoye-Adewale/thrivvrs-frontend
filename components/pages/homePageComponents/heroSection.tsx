import Image from "next/image";
import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import { H1, P } from "@/components/common/typography";

export type HeroSectionProps = {
    eyebrow?: string;
    title: string;
    description: string;
    secondaryDescription?: string;
    cta?: CtaItem[];
    image: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
};

export default function HeroSection({ hero }: { hero: HeroSectionProps }) {
    return (
        <section className="w-full bg-background py-20 lg:py-24">
            <div className="mx-auto flex w-full max-w-350 flex-col items-center justify-between gap-10 px-2.5 md:px-5 lg:flex-row">
                <div className="flex w-full flex-col items-center gap-2.5 text-center lg:w-1/2 lg:items-start lg:gap-5 lg:text-left">
                    {hero.eyebrow && (
                        <P className="text-sm font-semibold text-brand-muted sm:text-base">
                            {hero.eyebrow}
                        </P>
                    )}
                    <H1 className="max-w-242.5 text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                        {hero.title}
                    </H1>
                    <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                        {hero.description}
                    </P>
                    {hero.secondaryDescription && (
                        <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                            {hero.secondaryDescription}
                        </P>
                    )}
                    {hero.cta && hero.cta.length > 0 && (
                        <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:gap-6 lg:mt-2.5">
                            {hero.cta.map((item) => (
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
                <div className="w-full lg:w-1/2">
                    <Image
                        src={hero.image.src}
                        alt={hero.image.alt}
                        title={hero.image.alt}
                        width={hero.image.width}
                        height={hero.image.height}
                        priority
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="h-auto w-full rounded-xl border-15 border-primary object-cover"
                    />
                </div>
            </div>
        </section>
    );
}
