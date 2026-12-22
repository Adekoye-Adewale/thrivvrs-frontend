import CtaBannerSection from "@/components/common/ctaBannerSection";
import PageHeroSection from "@/components/common/pageHeroSection";
import PathCardsSection from "@/components/common/pathCardsSection";
import ValuesCarouselSection from "@/components/common/valuesCarouselSection";
import { aboutPageCopy } from "@/constant/pageCopies";

export default function AboutPageComponents() {
    return (
        <main className="w-full">
            <PageHeroSection hero={aboutPageCopy.hero} />
            <PathCardsSection section={aboutPageCopy.whoWeAre} />
            <ValuesCarouselSection section={aboutPageCopy.whatWeStandOn} />
            <CtaBannerSection banner={aboutPageCopy.twoPractices} />
        </main>
    );
}
