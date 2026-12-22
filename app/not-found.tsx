import { CtaLink } from "@/components/common/ctaLink";
import { H1, P } from "@/components/common/typography";

export default function NotFound() {
    return (
        <main className="flex flex-1 items-center justify-center bg-radial from-white via-brand-tint/60 to-brand-tint py-24">
            <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-5 px-4 text-center">
                <P className="text-sm font-extrabold tracking-widest text-secondary uppercase">
                    404 · Page Not Found
                </P>
                <H1 className="text-3xl leading-tight font-extrabold tracking-tight text-primary sm:text-5xl">
                    We couldn&apos;t find that page.
                </H1>
                <P className="text-base leading-relaxed text-primary/85 sm:text-lg">
                    The link you followed may have moved or no longer exists.
                    Head back home or reach out and we&apos;ll point you in the
                    right direction.
                </P>
                <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
                    <CtaLink href="/" variant="primary">
                        Back to Home
                    </CtaLink>
                    <CtaLink href="/contact-thrivvrs" variant="ghost">
                        Contact Thrivvrs
                    </CtaLink>
                </div>
            </div>
        </main>
    );
}
