import { H2, H3, P } from "@/components/common/typography";

export type FlowStep = {
    title: string;
    description: string;
};

export type ProcessCardsSectionProps = {
    principles: {
        title: string;
        items: string[];
    };
    flow: {
        title: string;
        steps: FlowStep[];
    };
    differentiators: {
        title: string;
        items: string[];
    };
};

export default function ProcessCardsSection({
    section,
}: {
    section: ProcessCardsSectionProps;
}) {
    return (
        <section className="w-full bg-background py-20 lg:py-24">
            <div className="mx-auto grid w-full max-w-350 grid-cols-1 items-start gap-8 px-2.5 md:px-5 lg:grid-cols-3">
                <article className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-lg shadow-black/10 lg:p-8">
                    <H2 className="text-2xl leading-tight font-extrabold text-primary sm:text-3xl">
                        {section.principles.title}
                    </H2>
                    <ul className="flex flex-col gap-2.5 text-base text-primary">
                        {section.principles.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                                <span
                                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                                    aria-hidden="true"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </article>

                <article className="flex flex-col gap-5 rounded-lg bg-white p-6 shadow-lg shadow-black/10 lg:p-8">
                    <H2 className="text-2xl leading-tight font-extrabold text-primary sm:text-3xl">
                        {section.flow.title}
                    </H2>
                    <ol className="flex flex-col gap-4">
                        {section.flow.steps.map((step) => (
                            <li key={step.title} className="flex flex-col gap-1">
                                <H3 className="text-base font-bold text-primary sm:text-lg">
                                    {step.title}
                                </H3>
                                <P className="text-sm leading-normal font-normal text-brand-muted sm:text-base">
                                    {step.description}
                                </P>
                            </li>
                        ))}
                    </ol>
                </article>

                <article className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-lg shadow-black/10 lg:p-8">
                    <H2 className="text-2xl leading-tight font-extrabold text-primary sm:text-3xl">
                        {section.differentiators.title}
                    </H2>
                    <ul className="flex flex-col gap-2.5 text-base text-primary">
                        {section.differentiators.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                                <span
                                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                                    aria-hidden="true"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </article>
            </div>
        </section>
    );
}
