import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    siteTitle,
    siteDescription,
    bookingUrl,
    newsletterHeading,
    copyrightText,
    "logoUrl": logo.asset->url,
    "logoAlt": logo.alt,
    mainMenu[]{
      label,
      slug,
      subMenu[]{
        label,
        slug
      }
    },
    footerLinks[]{
      label,
      slug
    },
    socialLinks[]{
      platform,
      url
    },
    defaultSeo{
      metaTitle,
      metaDescription,
      noIndex,
      "ogImageUrl": ogImage.asset->url
    }
  }
`);

export const PAGE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "page" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    routeGroup,
    "featuredImage": featuredImage{
      "url": asset->url,
      alt,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    seo{
      metaTitle,
      metaDescription,
      noIndex,
      "ogImageUrl": ogImage.asset->url
    },
    sections[]{
      ...,
      _type == "heroSection" => {
        ...,
        "image": image{
          "url": asset->url,
          alt,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height
        }
      },
      _type == "featureSplitSection" => {
        ...,
        "image": image{
          "url": asset->url,
          alt,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height
        }
      },
      _type == "testimonialsSection" => {
        ...,
        testimonials[]->{
          _id,
          quote,
          authorName,
          authorRole,
          rating,
          "image": image{
            "url": asset->url,
            alt,
            "width": asset->metadata.dimensions.width,
            "height": asset->metadata.dimensions.height
          }
        }
      },
      _type == "faqSection" => {
        ...,
        items[]->{
          _id,
          question,
          answer
        }
      },
      _type == "resourceCollectionSection" => {
        ...,
        selectedResources[]->{
          _id,
          title,
          "slug": slug.current,
          summary,
          accessTier,
          ctaLabel,
          externalUrl,
          "downloadUrl": downloadFile.asset->url,
          "coverImage": coverImage{
            "url": asset->url,
            alt,
            "width": asset->metadata.dimensions.width,
            "height": asset->metadata.dimensions.height
          }
        }
      }
    }
  }
`);

export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    contentType,
    excerpt,
    featured,
    publishedAt,
    readTimeMinutes,
    "category": categories[0]->title,
    "author": author->{
      name,
      role
    },
    "image": image{
      "url": asset->url,
      alt,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }
  }
`);

export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)][]{
    "slug": slug.current
  }
`);

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    contentType,
    excerpt,
    publishedAt,
    readTimeMinutes,
    tags,
    "categories": categories[]->{
      title,
      "slug": slug.current
    },
    "author": author->{
      name,
      role,
      bio,
      linkedinUrl,
      "avatarUrl": avatar.asset->url
    },
    "image": image{
      "url": asset->url,
      alt,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    body,
    seo{
      metaTitle,
      metaDescription,
      noIndex,
      "ogImageUrl": ogImage.asset->url
    },
    "relatedPosts": relatedPosts[]->{
      _id,
      title,
      "slug": slug.current,
      contentType,
      excerpt,
      publishedAt,
      readTimeMinutes,
      "category": categories[0]->title,
      "image": image{
        "url": asset->url,
        alt,
        "width": asset->metadata.dimensions.width,
        "height": asset->metadata.dimensions.height
      }
    }
  }
`);

export const RESOURCES_QUERY = defineQuery(`
  *[_type == "resource" && defined(slug.current)] | order(featured desc, publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    summary,
    featured,
    accessTier,
    priceLabel,
    resourceType,
    stage,
    practice,
    ctaLabel,
    externalUrl,
    requiresEmailGate,
    "downloadUrl": downloadFile.asset->url,
    "coverImage": coverImage{
      "url": asset->url,
      alt,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }
  }
`);
