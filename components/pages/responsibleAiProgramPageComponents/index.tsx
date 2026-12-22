import CardsGridSection from "@/components/common/cardsGridSection";
import CtaBannerSection from "@/components/common/ctaBannerSection";
import FaqSection from "@/components/common/faqSection";
import HeroSection from "@/components/pages/homePageComponents/heroSection";
import { responsibleAiProgramCopy } from "@/constant/aiStudioCopies";

export default function ResponsibleAiProgramPageComponents() {
    return (
        <main className="w-full">
            <HeroSection hero={responsibleAiProgramCopy.hero} />
            <CardsGridSection section={responsibleAiProgramCopy.details} />
            <CtaBannerSection banner={responsibleAiProgramCopy.getInvolved} />
            <FaqSection faq={responsibleAiProgramCopy.faqs} />
        </main>
    );
}
