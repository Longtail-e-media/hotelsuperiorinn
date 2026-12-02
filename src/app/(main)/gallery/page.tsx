import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getGalleryImages } from "@/lib/data";
import BannerHeader from "@/components/ui/BannerHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("gallery", { title: "Gallery" }, "/gallery");
}

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <main id="main-content">
      <BannerHeader title="Photo Gallery" />
      <GalleryGrid images={images} />
    </main>
  );
}
