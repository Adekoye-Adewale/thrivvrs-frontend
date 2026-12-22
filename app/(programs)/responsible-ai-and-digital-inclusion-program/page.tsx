import ResponsibleAiProgramPageComponents from "@/components/pages/responsibleAiProgramPageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.responsibleAiProgram);

export default function ResponsibleAIAndDigitalInclusionProgramPage() {
    return <ResponsibleAiProgramPageComponents />;
}
