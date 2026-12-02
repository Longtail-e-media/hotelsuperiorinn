import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getSlideshow, getHighlights, getTestimonials, getHomeGallery } from "@/lib/data";

import HeroSection from "@/components/home/HeroSection";
import BookingBar from "@/components/ui/BookingBar";
import HomeAbout from "@/components/home/HomeAbout";
import RoomsPreview from "@/components/home/RoomsPreview";
import FacilitiesTabs from "@/components/home/FacilitiesTabs";
import Amenities from "@/components/home/Amenities";
import Testimonials from "@/components/home/Testimonials";
import NearbyAttractionsSection from "@/components/home/NearbyAttractionsSection";
import LatestNews from "@/components/home/LatestNews";
import HomeGallery from "@/components/home/HomeGallery";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("home", {}, "/");
}

// Section order follows the Django theme's index.html. Sections that fetch their own data are server
// components; only those that need props (hero, tabs, testimonials, gallery) are fed from here.
export default async function Home() {
  const [slideshow, highlights, testimonials, gallery] = await Promise.all([
    getSlideshow(),
    getHighlights(),
    getTestimonials(),
    getHomeGallery(),
  ]);

  return (
    <main id="main-content">
      <div className="relative">
        <HeroSection slideshow={slideshow} />
        <BookingBar />
      </div>
      <HomeAbout />
      <RoomsPreview />
      <FacilitiesTabs highlights={highlights} />
      <Amenities limit={8} />
      <Testimonials testimonials={testimonials} />
      <NearbyAttractionsSection />
      <LatestNews />
      <HomeGallery images={gallery} />
    </main>
  );
}
