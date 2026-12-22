import ResourcesAiStudioPageComponents from "@/components/pages/resourcesAiStudioPageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.resourcesAiStudio);

export default function ResourcesAIInnovationStudioPage() {
    return <ResourcesAiStudioPageComponents />;
}
