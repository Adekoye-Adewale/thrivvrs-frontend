import Image from "next/image";
import { cva, type VariantProps } from "class-variance-authority";
import { CtaLink, type CtaItem } from "@/components/common/ctaLink";
import type { PathCardItem } from "@/components/common/pathCardsSection";
import { H2, H3, P } from "@/components/common/typography";
import { cn } from "@/lib/utils";

const bannerVariants = cva("w-full py-20 lg:py-24", {
    variants: {
        theme: {
            "light-blue": "bg-brand-tint text-primary",
            dark: "bg-primary text-accent",
            light: "bg-background text-primary",
        },
    },
    defaultVariants: {
        theme: "light-blue",
    },
});

export type CtaBannerProps = {
    titleLines: string[];
    description: string;
    secondaryDescription?: string;
    contactEmail?: string;
    theme?: VariantProps<typeof bannerVariants>["theme"];
    cta?: CtaItem[];
    cards?: PathCardItem[];
    image?: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
};

export default function CtaBannerSection({
    banner,
    className,
}: {
    banner: CtaBannerProps;
    className?: string;
}) {
    const isDark = banner.theme === "dark";

    return (
        <section
            className={cn(bannerVariants({ theme: banner.theme }), className)}
        >
            <div className="mx-auto flex w-full max-w-350 flex-col items-center gap-5 px-2.5 text-center md:px-5">
                <H2
                    className={cn(
                        "max-w-242.5 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-[3.25rem]",
                        isDark ? "text-accent" : "text-primary"
                    )}
                >
                    {banner.titleLines.map((line, index) => (
                        <span key={line} className="block">
                            {line}
                            {index < banner.titleLines.length - 1 ? " " : ""}
                        </span>
                    ))}
                </H2>
                <P
                    className={cn(
                        "max-w-175 text-base leading-normal font-normal sm:text-lg",
                        isDark ? "text-brand-soft" : "text-primary"
                    )}
                >
                    {banner.description}
                </P>
                {banner.secondaryDescription && (
                    <P
                        className={cn(
                            "max-w-175 text-base leading-normal font-normal sm:text-lg",
                            isDark ? "text-brand-soft" : "text-primary"
                        )}
                    >
                        {banner.secondaryDescription}
                    </P>
                )}
                {banner.contactEmail && (
                    <P
                        className={cn(
                            "text-base font-medium sm:text-lg",
                            isDark ? "text-accent" : "text-primary"
                        )}
                    >
                        Contact:{" "}
                        <a
                            href={`mailto:${banner.contactEmail}`}
                            className="underline underline-offset-4 transition-colors hover:text-secondary"
                        >
                            {banner.contactEmail}
                        </a>
                    </P>
                )}
                {banner.cta && banner.cta.length > 0 && (
                    <div className="mt-2 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        {banner.cta.map((item) => (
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
                {banner.cards && banner.cards.length > 0 && (
                    <div className="mt-6 grid w-full max-w-250 grid-cols-1 gap-6 text-left md:grid-cols-2">
                        {banner.cards.map((card) => (
                            <article
                                key={card.title}
                                className="flex h-full flex-col justify-between gap-6 rounded-lg bg-white p-6 shadow-lg shadow-black/10 lg:p-8"
                            >
                                <div className="flex flex-col gap-3">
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
                )}
                {banner.image && (
                    <div className="mt-4 w-full max-w-250">
                        <Image
                            src={banner.image.src}
                            alt={banner.image.alt}
                            width={banner.image.width}
                            height={banner.image.height}
                            sizes="(min-width: 1024px) 1000px, 100vw"
                            className="h-auto w-full rounded-xl object-cover shadow-lg shadow-black/10"
                        />
                    </div>
                )}
            </div>
        </section>
    );
}
