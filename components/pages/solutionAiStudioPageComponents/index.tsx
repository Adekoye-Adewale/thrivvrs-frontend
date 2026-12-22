import CardsGridSection from "@/components/common/cardsGridSection";
import CtaBannerSection from "@/components/common/ctaBannerSection";
import FeatureSplitSection from "@/components/common/featureSplitSection";
import HeroSection from "@/components/pages/homePageComponents/heroSection";
import { solutionAiStudioCopy } from "@/constant/aiStudioCopies";

export default function SolutionAiStudioPageComponents() {
    return (
        <main className="w-full">
            <HeroSection hero={solutionAiStudioCopy.hero} />
            <FeatureSplitSection section={solutionAiStudioCopy.whatWeBuild} />
            <CardsGridSection section={solutionAiStudioCopy.solutionAreas} />
            <CardsGridSection section={solutionAiStudioCopy.howDeveloped} />
            <CtaBannerSection banner={solutionAiStudioCopy.partnerships} />
        </main>
    );
}
