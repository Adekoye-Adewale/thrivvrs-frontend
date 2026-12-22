import Image from "next/image";
import {
    PortableText,
    type PortableTextBlock,
    type PortableTextComponents,
} from "@portabletext/react";
import { H2, H3, H4, P } from "@/components/common/typography";
import { urlForImage } from "@/lib/sanity/image";

const components: PortableTextComponents = {
    block: {
        h2: ({ children }) => (
            <H2 className="mt-8 mb-3 text-2xl font-extrabold text-primary sm:text-3xl">
                {children}
            </H2>
        ),
        h3: ({ children }) => (
            <H3 className="mt-6 mb-2 text-xl font-bold text-primary sm:text-2xl">
                {children}
            </H3>
        ),
        h4: ({ children }) => (
            <H4 className="mt-5 mb-2 text-lg font-bold text-primary">
                {children}
            </H4>
        ),
        normal: ({ children }) => (
            <P className="mb-4 text-base leading-relaxed text-primary/90 sm:text-lg">
                {children}
            </P>
        ),
        blockquote: ({ children }) => (
            <blockquote className="my-6 border-l-4 border-secondary bg-accent px-5 py-4 text-base font-medium text-primary italic">
                {children}
            </blockquote>
        ),
    },
    list: {
        bullet: ({ children }) => (
            <ul className="mb-4 list-disc space-y-2 pl-6 text-base text-primary/90 sm:text-lg">
                {children}
            </ul>
        ),
        number: ({ children }) => (
            <ol className="mb-4 list-decimal space-y-2 pl-6 text-base text-primary/90 sm:text-lg">
                {children}
            </ol>
        ),
    },
    marks: {
        link: ({ children, value }) => {
            const href = value?.href || "#";
            const openInNewTab = Boolean(value?.openInNewTab);
            return (
                <a
                    href={href}
                    target={openInNewTab ? "_blank" : undefined}
                    rel={openInNewTab ? "noopener noreferrer" : undefined}
                    className="font-medium text-secondary underline underline-offset-4 transition-colors hover:text-primary"
                >
                    {children}
                </a>
            );
        },
        code: ({ children }) => (
            <code className="rounded-sm bg-accent px-1.5 py-0.5 font-mono text-sm text-primary">
                {children}
            </code>
        ),
    },
    types: {
        mediaImage: ({ value }) => {
            if (!value?.asset) return null;
            const src = urlForImage(value).width(1200).auto("format").url();
            return (
                <figure className="my-8 flex flex-col gap-2">
                    <Image
                        src={src}
                        alt={value.alt || ""}
                        width={1200}
                        height={675}
                        className="h-auto w-full rounded-xl object-cover"
                    />
                    {value.caption && (
                        <figcaption className="text-center text-sm text-brand-muted">
                            {value.caption}
                        </figcaption>
                    )}
                </figure>
            );
        },
        image: ({ value }) => {
            if (!value?.asset) return null;
            const src = urlForImage(value).width(1200).auto("format").url();
            return (
                <figure className="my-8 flex flex-col gap-2">
                    <Image
                        src={src}
                        alt={value.alt || ""}
                        width={1200}
                        height={675}
                        className="h-auto w-full rounded-xl object-cover"
                    />
                </figure>
            );
        },
    },
};

export default function PortableTextRenderer({
    value,
}: {
    value: PortableTextBlock[];
}) {
    return <PortableText value={value} components={components} />;
}
