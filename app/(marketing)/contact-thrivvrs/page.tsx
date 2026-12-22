import ContactPageComponents from "@/components/pages/contactPageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.contact);

export default function ContactPage() {
    return <ContactPageComponents />;
}
