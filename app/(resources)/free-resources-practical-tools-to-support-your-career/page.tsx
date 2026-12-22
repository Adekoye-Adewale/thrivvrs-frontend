import { Suspense } from "react";
import FreeResourcesCareerPageComponents from "@/components/pages/freeResourcesCareerPageComponents";
import {
    getResources,
    mapSanityResourcesToDownloadable,
} from "@/lib/sanity/fetchers";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.freeResourcesCareer);

async function FreeResourcesContent() {
    const sanityResources = await getResources({ accessTier: "free" });
    const downloadableItems = mapSanityResourcesToDownloadable(sanityResources);
    return <FreeResourcesCareerPageComponents items={downloadableItems} />;
}

export default function FreeResourcesCareerPage() {
    return (
        <Suspense fallback={<FreeResourcesCareerPageComponents />}>
            <FreeResourcesContent />
        </Suspense>
    );
}
