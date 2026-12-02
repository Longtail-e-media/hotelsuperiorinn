import { site, SITE_URL, business } from "@/config/site";
import { getSiteInfo, getSocial } from "./data";
import { Room, Facility, Offer, BlogPost } from "@/types/content";

/**
 * Schema.org JSON-LD builders. Every function returns a plain object ready
 * to hand to <JsonLd schema={...} />. The ones that name the property read it
 * from the CMS, so they are async - await them.
 */

export async function buildOrganizationSchema() {
  const [{ name, contact, address }, { social }] = await Promise.all([getSiteInfo(), getSocial()]);
  return {
    "@context": "https://schema.org",
    "@type": site.schemaType,
    "@id": `${SITE_URL}/#organization`,
    name,
    url: SITE_URL,
    description: site.description,
    telephone: contact.phone,
    email: contact.email,
    priceRange: business.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.line1,
      addressLocality: address.city,
      addressRegion: address.region || undefined,
      postalCode: address.postalCode || undefined,
      addressCountry: address.country,
    },
    ...(address.geo && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: address.geo.latitude,
        longitude: address.geo.longitude,
      },
    }),
    checkinTime: business.checkinTime,
    checkoutTime: business.checkoutTime,
    amenityFeature: business.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    ...(business.aggregateRating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: business.aggregateRating.ratingValue,
        reviewCount: business.aggregateRating.reviewCount,
        bestRating: business.aggregateRating.bestRating,
        worstRating: business.aggregateRating.worstRating,
      },
    }),
    sameAs: social.map((s) => s.url),
  };
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildRoomSchema(room: Room, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.title,
    description: room.summary,
    url: `${SITE_URL}${path}`,
    ...(room.images[0] && { image: room.images[0] }),
    occupancy: {
      "@type": "QuantitativeValue",
      maxValue: room.capacity,
    },
    amenityFeature: room.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    offers: {
      "@type": "Offer",
      price: room.price,
      priceCurrency: business.currency,
      availability: "https://schema.org/InStock",
    },
  };
}

export async function buildOfferSchema(offer: Offer, path: string) {
  const { name } = await getSiteInfo();
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: offer.title,
    description: offer.summary,
    url: `${SITE_URL}${path}`,
    ...(offer.image && { image: offer.image }),
    price: offer.price,
    priceCurrency: business.currency,
    validFrom: offer.startDate,
    validThrough: offer.endDate,
    availability: "https://schema.org/InStock",
    seller: {
      "@type": site.schemaType[0],
      name,
      url: SITE_URL,
    },
  };
}

export async function buildBlogPostingSchema(post: BlogPost, path: string) {
  const { name } = await getSiteInfo();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}${path}`,
    ...(post.image && { image: post.image }),
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name,
      url: SITE_URL,
    },
  };
}

export async function buildFacilitySchema(facility: Facility, path: string) {
  const { name } = await getSiteInfo();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: facility.title,
    description: facility.summary,
    url: `${SITE_URL}${path}`,
    ...(facility.images[0] && { image: facility.images[0] }),
    provider: {
      "@type": site.schemaType[0],
      name,
      url: SITE_URL,
    },
  };
}
