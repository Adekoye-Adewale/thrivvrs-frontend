import PageHeroSection from "@/components/common/pageHeroSection";
import ResourceDownloadGridSection, {
    type DownloadableResourceItem,
} from "@/components/common/resourceDownloadGridSection";
import { freeResourcesCareerCopy } from "@/constant/careerCopies";

export default function FreeResourcesCareerPageComponents({
    items,
}: {
    items?: DownloadableResourceItem[];
}) {
    const resolvedItems =
        items && items.length > 0
            ? items
            : freeResourcesCareerCopy.downloads.items;

    return (
        <main className="w-full">
            <PageHeroSection hero={freeResourcesCareerCopy.hero} />
            <ResourceDownloadGridSection section={{ items: resolvedItems }} />
        </main>
    );
}
