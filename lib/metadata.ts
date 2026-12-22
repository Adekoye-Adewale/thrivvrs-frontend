import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  title: {
    default: "Thrivvrs | Helping With AI Adoption",
    template: "%s | Thrivvrs",
  },
  description:
    "Clarity-driven consulting, AI Innovation Studio, and programs helping individuals and organizations adopt AI responsibly.",
  metadataBase: new URL("https://www.thrivvrs.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.thrivvrs.com",
    siteName: "Thrivvrs",
    title: "Thrivvrs | Helping With AI Adoption",
    description:
      "Clarity-driven consulting, AI Innovation Studio, and programs helping individuals and organizations adopt AI responsibly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thrivvrs | Helping With AI Adoption",
    description:
      "Clarity-driven consulting, AI Innovation Studio, and programs helping individuals and organizations adopt AI responsibly.",
  },
};
