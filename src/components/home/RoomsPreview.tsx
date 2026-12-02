import { getRooms } from "@/lib/data";
import RoomsCarousel from "./RoomsCarousel";

export default async function RoomsPreview() {
  const rooms = await getRooms();
  if (rooms.length === 0) return null;
  return <RoomsCarousel rooms={rooms} />;
}
