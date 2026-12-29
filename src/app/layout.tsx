import type { Metadata } from "next";
import "./globals.css";
import { site, SITE_URL } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { buildOrganizationSchema } from "@/lib/schema";
import { getSiteInfo } from "@/lib/data";
import { firstText, getHomeMeta, getShareImages, getRobots } from "@/lib/metadata";
import SiteScripts from "@/components/seo/SiteScripts";
import Analytics from "@/components/Analytics";

// Site name and favicon come from the CMS (`siteregulars`).
export async function generateMetadata(): Promise<Metadata> {
  const [{ name, description: brief, favicon }, home, share, robots] = await Promise.all([getSiteInfo(), getHomeMeta(), getShareImages(), getRobots()]);
  const title = firstText(home.meta_title) ?? name;
  const description = firstText(home.meta_description) ?? brief;
  const fb = firstText(share.fb_img);
  const x = firstText(share.x_img, share.fb_img);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${name}`,
    },
    description,
    keywords: firstText(home.meta_keywords),
    ...(favicon && { icons: { icon: favicon } }),
    robots: { ...robots, googleBot: robots }, // the CMS switch: metadata -> scripts.robots
    openGraph: {
      title,
      description,
      url: SITE_URL,
      siteName: name,
      locale: site.locale,
      type: "website",
      // Pages without metadata of their own (404, errors) still get the CMS share image.
      ...(fb && { images: [{ url: fb }] }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(x && { images: [x] }),
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <JsonLd schema={await buildOrganizationSchema()} />
        {children}
        {/* Analytics: GTM / GA4 / Clarity / FB Pixel - injected only when real IDs exist in the CMS */}
        <SiteScripts />
        <Analytics />
      </body>
    </html>
  );
}
