import CardsGridSection from "@/components/common/cardsGridSection";
import CtaBannerSection from "@/components/common/ctaBannerSection";
import FaqSection from "@/components/common/faqSection";
import FeatureSplitSection from "@/components/common/featureSplitSection";
import PageHeroSection from "@/components/common/pageHeroSection";
import { careerConsultingCopy } from "@/constant/careerCopies";

export default function CareerConsultingPageComponents() {
    return (
        <main className="w-full">
            <PageHeroSection hero={careerConsultingCopy.hero} />
            <CardsGridSection section={careerConsultingCopy.problemAndMethod} />
            <CardsGridSection section={careerConsultingCopy.fourPillars} />
            <CardsGridSection section={careerConsultingCopy.programs} />
            <FeatureSplitSection section={careerConsultingCopy.servicesIntro} />
            <CardsGridSection
                section={careerConsultingCopy.individualServices}
            />
            <CardsGridSection section={careerConsultingCopy.packages} />
            <FeatureSplitSection
                section={careerConsultingCopy.featuredResource}
            />
            <CtaBannerSection
                banner={careerConsultingCopy.strategicSessions}
            />
            <FeatureSplitSection section={careerConsultingCopy.whoWeServe} />
            <FaqSection faq={careerConsultingCopy.faqs} />
        </main>
    );
}
