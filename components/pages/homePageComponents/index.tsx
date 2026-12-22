import CtaBannerSection from "@/components/common/ctaBannerSection";
import FaqSection from "@/components/common/faqSection";
import PathCardsSection from "@/components/common/pathCardsSection";
import TestimonialSection from "@/components/common/testimonialSection";
import { homepageCopy } from "@/constant/pageCopies";
import HeroSection from "./heroSection";

export default function HomePageComponents() {
    return (
        <main className="w-full">
            <HeroSection hero={homepageCopy.hero} />
            <CtaBannerSection banner={homepageCopy.twoPractices} />
            <PathCardsSection section={homepageCopy.findTheRightPath} />
            <TestimonialSection testimonial={homepageCopy.testimonial} />
            <CtaBannerSection banner={homepageCopy.notSureWhereToStart} />
            <FaqSection faq={homepageCopy.commonQuestions} />
        </main>
    );
}
