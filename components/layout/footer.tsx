import Link from "next/link";
import { InstagramIcon, LinkedInIcon } from "@/components/common/socialIcons";
import { FooterNewsletterForm } from "@/components/forms";
import { footerCopy, footerMenu } from "@/constant/siteMenu";

export default function SiteFooter() {
    return (
        <footer className="mt-auto w-full bg-neutral-950 text-neutral-300">
            <div className="mx-auto flex w-full max-w-350 flex-col items-center gap-8 px-4 pt-14 pb-8 md:px-5">
                <nav
                    aria-label="Footer navigation"
                    className="flex flex-wrap items-center justify-center gap-y-2 text-center"
                >
                    {footerMenu.map((item, index) => (
                        <span
                            key={item.slug}
                            className="inline-flex items-center"
                        >
                            {index > 0 && (
                                <span
                                    className="mx-4 hidden text-neutral-600 sm:inline"
                                    aria-hidden="true"
                                >
                                    |
                                </span>
                            )}
                            <Link
                                href={item.slug}
                                className="px-2 text-base font-semibold text-slate-400 transition-colors hover:text-secondary lg:text-lg"
                            >
                                {item.label}
                            </Link>
                        </span>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    {footerCopy.socialLinks.map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="inline-flex size-9 items-center justify-center rounded-full border border-secondary/50 text-secondary transition-colors hover:border-secondary hover:bg-secondary hover:text-primary"
                        >
                            {social.label === "Instagram" ? (
                                <InstagramIcon className="size-4" />
                            ) : (
                                <LinkedInIcon className="size-4" />
                            )}
                        </a>
                    ))}
                </div>

                <div className="flex w-full max-w-md flex-col items-center gap-4 text-center">
                    <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">
                        {footerCopy.newsletterHeading}
                    </p>
                    <FooterNewsletterForm
                        placeholder={footerCopy.emailPlaceholder}
                        submitLabel={footerCopy.subscribeLabel}
                    />
                </div>

                <div className="w-full border-t border-neutral-800 pt-6">
                    <div className="flex flex-col items-center justify-between gap-2 text-xs text-brand-muted sm:flex-row">
                        <p>{footerCopy.copyright}</p>
                        <div className="flex items-center gap-4">
                            {footerCopy.legalLinks.map((link) => (
                                <Link
                                    key={link.slug}
                                    href={link.slug}
                                    className="transition-colors hover:text-neutral-300"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
