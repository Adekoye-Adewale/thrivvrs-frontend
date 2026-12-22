import Image from "next/image";
import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import { H1, P } from "@/components/common/typography";

export type PageHeroProps = {
    eyebrow?: string;
    title: string;
    description: string;
    cta?: CtaItem[];
    image?: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
};

export default function PageHeroSection({ hero }: { hero: PageHeroProps }) {
    return (
        <section className="relative w-full overflow-hidden bg-radial from-white via-brand-tint/70 to-brand-tint py-20 lg:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,19,33,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,19,33,0.04)_1px,transparent_1px)] bg-size-[40px_40px]"
            />
            <div className="relative mx-auto flex w-full max-w-350 flex-col items-center gap-4 px-2.5 text-center md:px-5">
                {hero.eyebrow && (
                    <P className="text-sm font-semibold tracking-wide text-secondary uppercase">
                        {hero.eyebrow}
                    </P>
                )}
                <H1 className="max-w-242.5 text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
                    {hero.title}
                </H1>
                <P className="max-w-175 text-base leading-normal font-normal text-primary sm:text-lg">
                    {hero.description}
                </P>
                {hero.cta && hero.cta.length > 0 && (
                    <div className="mt-2 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
                {hero.image && (
                    <div className="mt-6 w-full max-w-250">
                        <Image
                            src={hero.image.src}
                            alt={hero.image.alt}
                            width={hero.image.width}
                            height={hero.image.height}
                            priority
                            sizes="(min-width: 1024px) 1000px, 100vw"
                            className="h-auto w-full rounded-xl object-cover shadow-lg shadow-black/10"
                        />
                    </div>
                )}
            </div>
        </section>
    );
}
