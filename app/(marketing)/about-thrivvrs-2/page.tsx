import AboutPageComponents from "@/components/pages/aboutPageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.about);

export default function AboutPage() {
    return <AboutPageComponents />;
}
