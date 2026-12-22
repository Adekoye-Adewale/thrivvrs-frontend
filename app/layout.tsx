import type { Metadata } from "next";
import Script from "next/script";
import GoogleAnalytics from "@/components/analytics/googleAnalytics";
import GoogleTagManager from "@/components/analytics/googleTagManager";
import CookieBanner from "@/components/common/cookieBanner";
import { plusJakartaSans } from "@/lib/font";
import { siteMetadata } from "@/lib/metadata";
import "./globals.css";
import SiteHeader from "@/components/layout/header";
import SiteFooter from "@/components/layout/footer";

export const metadata: Metadata = siteMetadata;

const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${plusJakartaSans.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col font-sans">
                <GoogleTagManager gtmId={gtmId} />
                <GoogleAnalytics measurementId={gaMeasurementId} />
                {recaptchaSiteKey && (
                    <Script
                        src={`https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`}
                        strategy="afterInteractive"
                    />
                )}
                <SiteHeader />
                {children}
                <SiteFooter />
                <CookieBanner />
            </body>
        </html>
    );
}
