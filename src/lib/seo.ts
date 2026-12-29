import type { Metadata } from "next";
import { site } from "@/config/site";
import { getSiteInfo } from "./data";
import { firstText, getHomeMeta, getSchemaEntries, getShareImages } from "./metadata";

const slugOf = (s?: string) => s?.trim().replace(/^\/+/, "");

/**
 * Per-page metadata from the CMS. For title, description and keywords the first non-empty value wins:
 *   1. the page's entry in the `schema` API (slug = `cmsKey`, by default the path without its slash)
 *   2. `home_meta` from the `metadata` API: the homepage's meta and the site default
 *   3. the text passed in, used when the CMS is unreachable or empty
 * Share image (Facebook, WhatsApp, X): `image` (e.g. an article's `fb_img`) -> the entry's `fb_upload` -> the site-wide
 * `siteregulars` image (its `fb_img`, else its `default` photo).
 * With `own` (rooms, offers, posts, CMS articles) the passed text is the page's own content, so it comes before the default.
 * With `absolute` the passed title is used as written (the home page), otherwise the layout's "%s | name" template applies.
 */
export async function pageMeta({
  title,
  description,
  path,
  image,
  cmsKey = path.slice(1),
  own = false,
  absolute = false,
}: {
  title: string;
  description?: string;
  path: string;
  image?: string;
  cmsKey?: string;
  own?: boolean;
  absolute?: boolean;
}): Promise<Metadata> {
  const [entries, home, share, { name }] = await Promise.all([getSchemaEntries(), getHomeMeta(), getShareImages(), getSiteInfo()]);
  const entry = cmsKey ? entries.find((e) => slugOf(e.slug) === cmsKey) : undefined;

  const cmsTitle = firstText(entry?.meta_title, own ? undefined : home.meta_title);
  const desc = firstText(entry?.meta_description, own ? description : home.meta_description, description, home.meta_description);
  const keywords = firstText(entry?.meta_keywords, home.meta_keywords);

  const pageImage = firstText(image, entry?.fb_upload);
  const ogImage = pageImage ?? firstText(share.fb_img);
  const xImage = pageImage ?? firstText(share.x_img, share.fb_img);
  const shareTitle = cmsTitle ?? (absolute ? title : `${title} | ${name}`);

  return {
    // CMS titles are used exactly as written; others get the layout's "%s | name" template.
    title: cmsTitle || absolute ? { absolute: cmsTitle ?? title } : title,
    description: desc,
    keywords,
    alternates: { canonical: path },
    // A page's openGraph/twitter replace the layout's whole object, so the site-wide fields are repeated here.
    openGraph: {
      type: "website",
      siteName: name,
      locale: site.locale,
      title: shareTitle,
      description: desc,
      url: path,
      ...(ogImage && { images: [{ url: ogImage }] }),
    },
    twitter: { card: "summary_large_image", title: shareTitle, description: desc, ...(xImage && { images: [xImage] }) },
  };
}

// Pages whose title/description are their own content (the CMS home meta must not override them).
const OWN = new Set(["room", "offer", "facility", "blog-post", "article"]);

/** Page-level metadata for a route. `key` is the CMS `schema` slug ("home", "gallery", ...) or a detail-page kind. */
export async function buildMetadata(
  key: string,
  overrides: { title?: string; description?: string; image?: string } = {},
  path = "/"
): Promise<Metadata> {
  const { name, description } = await getSiteInfo();
  return pageMeta({
    title: overrides.title ?? name,
    description: overrides.description ?? description,
    path,
    image: overrides.image,
    cmsKey: key,
    own: OWN.has(key),
    absolute: !overrides.title,
  });
}
