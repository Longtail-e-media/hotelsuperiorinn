import type { Metadata } from "next";
import "./globals.css";
import { site, SITE_URL } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { buildOrganizationSchema } from "@/lib/schema";
import { getSiteInfo } from "@/lib/data";

// Site name and favicon come from the CMS (`siteregulars`).
export async function generateMetadata(): Promise<Metadata> {
  const { name, favicon } = await getSiteInfo();
  const title = `${name} | ${site.tagline}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${name}`,
    },
    description: site.description,
    keywords: site.keywords,
    ...(favicon && { icons: { icon: favicon } }),
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: {
      title,
      description: site.description,
      url: SITE_URL,
      siteName: name,
      locale: site.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: site.description,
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
      </body>
    </html>
  );
}
