import { Metadata } from "next";
import { site, SITE_URL } from "@/config/site";
import { getSiteInfo } from "./data";

interface MetadataOverrides {
  title?: string;
  description?: string;
  image?: string;
}

export async function buildMetadata(
  _key: string,
  overrides: MetadataOverrides = {},
  path: string = "/"
): Promise<Metadata> {
  const { name } = await getSiteInfo();
  const title = overrides.title ? `${overrides.title} | ${name}` : `${name} | ${site.tagline}`;
  const description = overrides.description ?? site.description;
  const url = `${SITE_URL}${path}`;

  return {
    // The root layout's title.template already appends "| name" to a plain string.
    title: overrides.title ?? { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: name,
      locale: site.locale,
      type: "website",
      images: overrides.image ? [{ url: overrides.image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: overrides.image ? [overrides.image] : undefined,
    },
  };
}
