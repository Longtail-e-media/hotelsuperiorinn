import { MetadataRoute } from "next";
import { getRooms, getPackageItems, getFacilities, getOffers, getBlogs, getArticlePages } from "@/lib/data";
import { SITE_URL } from "@/config/site";
import { getRobots } from "@/lib/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!(await getRobots()).index) return []; // indexing is switched off in the CMS

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/rooms`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/offers`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/facilities`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/gallery`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const [rooms, events, dining, facilities, offers, posts, articles] = await Promise.all([
    getRooms(),
    getPackageItems("events"),
    getPackageItems("restaurant"),
    getFacilities(),
    getOffers(),
    getBlogs(),
    getArticlePages(),
  ]);

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const roomEntries: MetadataRoute.Sitemap = rooms.map((room) => ({
    url: `${SITE_URL}/rooms/${room.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Events and restaurant are listed once the CMS has entries for them.
  const sectionEntries: MetadataRoute.Sitemap = [
    ["events", events],
    ["restaurant", dining],
  ].flatMap(([slug, items]) =>
    (items as typeof rooms).length === 0
      ? []
      : [...((items as typeof rooms).length > 1 ? [slug as string] : []), ...(items as typeof rooms).map((i) => `${slug}/${i.slug}`)].map((path) => ({ // a lone entry's list page just redirects to it
          url: `${SITE_URL}/${path}`,
          lastModified: new Date(),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }))
  );

  const facilityEntries: MetadataRoute.Sitemap = facilities.map((facility) => ({
    url: `${SITE_URL}/facilities/${facility.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const offerEntries: MetadataRoute.Sitemap = offers.map((offer) => ({
    url: `${SITE_URL}/offers/${offer.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticPages, ...articleEntries, ...roomEntries, ...sectionEntries, ...facilityEntries, ...offerEntries, ...blogEntries];
}
