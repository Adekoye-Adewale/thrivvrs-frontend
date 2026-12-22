import AiInnovationStudioPageComponents from "@/components/pages/aiInnovationStudioPageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.aiInnovationStudio);

export default function AIInnovationStudioPage() {
    return <AiInnovationStudioPageComponents />;
}
