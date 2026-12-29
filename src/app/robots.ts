import { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { getRobots } from "@/lib/metadata";

// Follows the CMS switch (metadata -> scripts.robots): with indexing off, the whole site is closed to crawlers.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const { index } = await getRobots();
  if (!index) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/under-construction", "/payment-result"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
