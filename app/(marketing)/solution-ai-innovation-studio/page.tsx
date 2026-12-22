import SolutionAiStudioPageComponents from "@/components/pages/solutionAiStudioPageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.solutionAiStudio);

export default function SolutionAIInnovationStudioPage() {
    return <SolutionAiStudioPageComponents />;
}
