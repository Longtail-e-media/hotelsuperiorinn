import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import BannerHeader from "@/components/ui/BannerHeader";
import Amenities from "@/components/home/Amenities";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("facilities", { title: "Facilities" }, "/facilities");
}

export default function FacilitiesPage() {
  return (
    <main id="main-content">
      <BannerHeader title="Facilities" />
      <Amenities heading={false} />
    </main>
  );
}
