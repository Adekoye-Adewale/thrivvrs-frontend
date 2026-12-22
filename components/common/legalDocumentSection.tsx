import { H1, H2, P } from "@/components/common/typography";

export type LegalSectionBlock = {
    heading: string;
    paragraphs: string[];
    contactEmail?: string;
    contactPrefix?: string;
};

export type LegalDocumentProps = {
    title: string;
    lastUpdated?: string;
    sections: LegalSectionBlock[];
};

export default function LegalDocumentSection({
    document,
}: {
    document: LegalDocumentProps;
}) {
    return (
        <main className="w-full bg-background py-14 lg:py-20">
            <article className="mx-auto flex w-full max-w-250 flex-col gap-10 px-4 md:px-6">
                <header className="flex flex-col gap-3 border-b border-border pb-6">
                    <H1 className="text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-5xl">
                        {document.title}
                    </H1>
                    {document.lastUpdated && (
                        <P className="text-sm font-medium text-brand-muted">
                            Last updated: {document.lastUpdated}
                        </P>
                    )}
                </header>

                <div className="flex flex-col gap-8">
                    {document.sections.map((section) => (
                        <section
                            key={section.heading}
                            className="flex flex-col gap-3"
                        >
                            <H2 className="text-2xl leading-snug font-extrabold text-primary sm:text-3xl">
                                {section.heading}
                            </H2>
                            {section.paragraphs.map((paragraph) => (
                                <P
                                    key={paragraph}
                                    className="text-base leading-relaxed font-normal text-primary/90 sm:text-lg"
                                >
                                    {paragraph}
                                </P>
                            ))}
                            {section.contactEmail && (
                                <P className="text-base leading-relaxed font-normal text-primary/90 sm:text-lg">
                                    {section.contactPrefix ??
                                        "For questions about this notice or your information, contact"}{" "}
                                    <a
                                        href={`mailto:${section.contactEmail}`}
                                        className="font-medium text-secondary underline underline-offset-4 transition-colors hover:text-primary"
                                    >
                                        {section.contactEmail}
                                    </a>
                                    .
                                </P>
                            )}
                        </section>
                    ))}
                </div>
            </article>
        </main>
    );
}
