import PageHeroSection from "@/components/common/pageHeroSection";
import ProcessCardsSection from "@/components/common/processCardsSection";
import { howWeWorkAiStudioCopy } from "@/constant/aiStudioCopies";

export default function HowWeWorkAiStudioPageComponents() {
    return (
        <main className="w-full">
            <PageHeroSection hero={howWeWorkAiStudioCopy.hero} />
            <ProcessCardsSection section={howWeWorkAiStudioCopy.process} />
        </main>
    );
}
