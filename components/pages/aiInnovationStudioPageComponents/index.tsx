import CtaBannerSection from "@/components/common/ctaBannerSection";
import FeatureSplitSection from "@/components/common/featureSplitSection";
import PageHeroSection from "@/components/common/pageHeroSection";
import TestimonialsGridSection from "@/components/common/testimonialsGridSection";
import ValuesCarouselSection from "@/components/common/valuesCarouselSection";
import { aiInnovationStudioCopy } from "@/constant/aiStudioCopies";

export default function AiInnovationStudioPageComponents() {
    return (
        <main className="w-full">
            <PageHeroSection hero={aiInnovationStudioCopy.hero} />
            <FeatureSplitSection section={aiInnovationStudioCopy.whatWeDo} />
            <ValuesCarouselSection
                section={aiInnovationStudioCopy.focusAreas}
            />
            <FeatureSplitSection
                section={aiInnovationStudioCopy.whoWeWorkWith}
            />
            <CtaBannerSection
                banner={aiInnovationStudioCopy.howClientsEngage}
            />
            <TestimonialsGridSection
                section={aiInnovationStudioCopy.testimonials}
            />
        </main>
    );
}
