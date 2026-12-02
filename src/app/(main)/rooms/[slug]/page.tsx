import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getRooms, findRoomBySlug, getSiteInfo } from "@/lib/data";
import { buildBreadcrumbSchema, buildRoomSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import RoomDetail from "@/components/rooms/RoomDetail";

interface RoomPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const rooms = await getRooms();
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = await findRoomBySlug(slug);
  if (!room) return buildMetadata("room", {}, `/rooms/${slug}`);
  return buildMetadata(
    "room",
    { title: room.title, description: room.summary, image: room.images[0] },
    `/rooms/${slug}`
  );
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { slug } = await params;
  const room = await findRoomBySlug(slug);
  if (!room) notFound();

  const [allRooms, { contact }] = await Promise.all([getRooms(), getSiteInfo()]);
  const otherRooms = allRooms.filter((r) => r.slug !== slug);

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Rooms", path: "/rooms" },
            { name: room.title, path: `/rooms/${slug}` },
          ]),
          buildRoomSchema(room, `/rooms/${slug}`),
        ]}
      />
      <RoomDetail room={room} otherRooms={otherRooms} whatsapp={contact.whatsapp} phone={contact.phone} />
    </main>
  );
}
