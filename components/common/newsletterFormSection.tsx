import { H1, P } from "@/components/common/typography";
import { NewsletterForm } from "@/components/forms";

export type NewsletterFormSectionProps = {
    title: string;
    description: string;
    submitLabel: string;
    successMessage: string;
};

export default function NewsletterFormSection({
    section,
}: {
    section: NewsletterFormSectionProps;
}) {
    return (
        <section className="w-full bg-background py-20 lg:py-28">
            <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-8 px-4 md:px-6">
                <div className="flex flex-col items-center gap-3 text-center">
                    <H1 className="text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-5xl">
                        {section.title}
                    </H1>
                    <P className="max-w-xl text-base leading-normal font-normal text-primary sm:text-lg">
                        {section.description}
                    </P>
                </div>

                <NewsletterForm
                    submitLabel={section.submitLabel}
                    successMessage={section.successMessage}
                />
            </div>
        </section>
    );
}
