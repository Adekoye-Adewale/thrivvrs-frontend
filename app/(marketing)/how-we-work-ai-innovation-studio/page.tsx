import HowWeWorkAiStudioPageComponents from "@/components/pages/howWeWorkAiStudioPageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.howWeWorkAiStudio);

export default function HowWeWorkAIInnovationStudioPage() {
    return <HowWeWorkAiStudioPageComponents />;
}
