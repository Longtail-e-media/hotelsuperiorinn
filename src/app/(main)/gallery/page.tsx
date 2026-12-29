import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getInnerGallery } from "@/lib/data";
import BannerHeader from "@/components/ui/BannerHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import PageSchemas from "@/components/seo/PageSchemas";
import PageFaq from "@/components/seo/PageFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("gallery", { title: "Gallery" }, "/gallery");
}

export default async function GalleryPage() {
  const images = await getInnerGallery();

  return (
    <main id="main-content">
      <PageSchemas slug="gallery" />
      <BannerHeader slug="gallery" title="Photo Gallery" />
      <GalleryGrid images={images} />
      <PageFaq slug="gallery" />
    </main>
  );
}
