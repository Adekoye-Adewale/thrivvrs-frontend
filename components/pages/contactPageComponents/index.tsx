import ContactChannelsSection from "@/components/common/contactChannelsSection";
import PageHeroSection from "@/components/common/pageHeroSection";
import { contactPageCopy } from "@/constant/pageCopies";

export default function ContactPageComponents() {
    return (
        <main className="w-full">
            <PageHeroSection hero={contactPageCopy.hero} />
            <ContactChannelsSection section={contactPageCopy.channels} />
        </main>
    );
}
