import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getRooms, getSiteInfo } from "@/lib/data";
import BannerHeader from "@/components/ui/BannerHeader";
import RoomsList from "@/components/rooms/RoomsList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("rooms", { title: "Rooms & Suites" }, "/rooms");
}

export default async function RoomsPage() {
  const [rooms, { contact }] = await Promise.all([getRooms(), getSiteInfo()]);

  return (
    <main id="main-content">
      <BannerHeader title="Rooms & Suites" />
      <RoomsList rooms={rooms} whatsapp={contact.whatsapp} phone={contact.phone} />
    </main>
  );
}
