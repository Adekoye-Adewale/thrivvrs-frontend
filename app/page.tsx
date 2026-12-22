import HomePageComponents from "@/components/pages/homePageComponents";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata(pageSeo.home);

export default function Home() {
    return <HomePageComponents />;
}
