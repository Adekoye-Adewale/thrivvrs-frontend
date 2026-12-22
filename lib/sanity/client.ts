import { createClient, type QueryParams } from "next-sanity";
import { sanityApiVersion, sanityDataset, sanityProjectId } from "./env";

export const sanityClient = createClient({
    projectId: sanityProjectId,
    dataset: sanityDataset,
    apiVersion: sanityApiVersion,
    useCdn: true,
});

export async function sanityFetch<T>({
    query,
    params = {},
    revalidate = 60,
    tags = [],
}: {
    query: string;
    params?: QueryParams;
    revalidate?: number | false;
    tags?: string[];
}): Promise<T> {
    return sanityClient.fetch<T>(query, params, {
        next: {
            revalidate: tags.length > 0 ? false : revalidate,
            tags,
        },
    });
}
