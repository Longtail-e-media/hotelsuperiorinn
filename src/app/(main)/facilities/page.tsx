import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import BannerHeader from "@/components/ui/BannerHeader";
import Amenities from "@/components/home/Amenities";
import PageSchemas from "@/components/seo/PageSchemas";
import PageFaq from "@/components/seo/PageFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("facilities", { title: "Facilities" }, "/facilities");
}

export default function FacilitiesPage() {
  return (
    <main id="main-content">
      <PageSchemas slug="facilities" />
      <BannerHeader slug="facilities" title="Facilities" />
      <Amenities heading={false} />
      <PageFaq slug="facilities" />
    </main>
  );
}
