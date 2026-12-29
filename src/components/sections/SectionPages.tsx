import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { findPackageItem, getPackageInfo, getPackageItems, getSiteInfo } from "@/lib/data";
import { buildBreadcrumbSchema, buildRoomSchema } from "@/lib/schema";
import { Section } from "@/config/sections";
import BannerHeader from "@/components/ui/BannerHeader";
import JsonLd from "@/components/seo/JsonLd";
import PageSchemas from "@/components/seo/PageSchemas";
import PageFaq from "@/components/seo/PageFaq";
import RoomsList from "@/components/rooms/RoomsList";
import RoomDetail from "@/components/rooms/RoomDetail";

// Pages shared by every package section (rooms, events, restaurant): the route files only name the section.

export const sectionListMetadata = (s: Section): Promise<Metadata> => buildMetadata(s.slug, { title: s.title }, `/${s.slug}`);

export async function sectionStaticParams(s: Section) {
  return (await getPackageItems(s.slug)).map((item) => ({ slug: item.slug }));
}

export async function sectionDetailMetadata(s: Section, slug: string): Promise<Metadata> {
  const item = await findPackageItem(s.slug, slug);
  const path = `/${s.slug}/${slug}`;
  return item ? buildMetadata("room", { title: item.title, description: item.summary, image: item.images[0] }, path) : buildMetadata("room", {}, path);
}

/** The listing: the package's CMS banner / title / schema / FAQs, its intro text, and one card per entry.
 *  With a single entry a list is pointless, so the visitor goes straight to that entry's page. */
export async function SectionListPage({ section }: { section: Section }) {
  const [items, info, { contact, booking }] = await Promise.all([getPackageItems(section.slug), getPackageInfo(section.slug), getSiteInfo()]);

  if (items.length === 1) redirect(`/${section.slug}/${items[0].slug}`);

  return (
    <main id="main-content">
      <PageSchemas slug={section.slug} />
      <BannerHeader slug={section.slug} title={section.title} />
      <RoomsList section={section} items={items} intro={info?.description ?? ""} whatsapp={contact.whatsapp} phone={contact.phone} booking={booking} />
      <PageFaq slug={section.slug} />
    </main>
  );
}

export async function SectionDetailPage({ section, slug }: { section: Section; slug: string }) {
  const [items, { contact, booking }] = await Promise.all([getPackageItems(section.slug), getSiteInfo()]);
  const item = items.find((i) => i.slug === slug);
  if (!item) notFound();
  const path = `/${section.slug}/${slug}`;

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: section.title, path: `/${section.slug}` },
            { name: item.title, path },
          ]),
          ...(section.booking ? [buildRoomSchema(item, path)] : []), // HotelRoom markup only fits rooms
        ]}
      />
      <RoomDetail
        section={section}
        room={item}
        otherRooms={items.filter((i) => i.slug !== slug)}
        whatsapp={contact.whatsapp}
        phone={contact.phone}
        booking={booking}
      />
    </main>
  );
}
