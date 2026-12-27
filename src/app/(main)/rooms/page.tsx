import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getRooms, getSiteInfo } from "@/lib/data";
import BannerHeader from "@/components/ui/BannerHeader";
import RoomsList from "@/components/rooms/RoomsList";
import PageSchemas from "@/components/seo/PageSchemas";
import PageFaq from "@/components/seo/PageFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("rooms", { title: "Rooms & Suites" }, "/rooms");
}

export default async function RoomsPage() {
  const [rooms, { contact }] = await Promise.all([getRooms(), getSiteInfo()]);

  return (
    <main id="main-content">
      <PageSchemas slug="rooms" />
      <BannerHeader title="Rooms & Suites" />
      <RoomsList rooms={rooms} whatsapp={contact.whatsapp} phone={contact.phone} />
      <PageFaq slug="rooms" />
    </main>
  );
}
