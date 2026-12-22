import CtaBannerSection from "@/components/common/ctaBannerSection";
import ResourceTiersHeroSection from "@/components/common/resourceTiersHeroSection";
import { resourcesAiStudioCopy } from "@/constant/aiStudioCopies";

export default function ResourcesAiStudioPageComponents() {
    return (
        <main className="w-full">
            <ResourceTiersHeroSection section={resourcesAiStudioCopy.hero} />
            <CtaBannerSection banner={resourcesAiStudioCopy.beyondResources} />
        </main>
    );
}
