import CareerConsultingPageComponents from "@/components/pages/careerConsultingPageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.careerConsultation);

export default function CareerAndPersonalBrandingConsultationPage() {
    return <CareerConsultingPageComponents />;
}
