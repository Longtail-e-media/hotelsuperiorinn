import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getOffers } from "@/lib/data";
import BannerHeader from "@/components/ui/BannerHeader";
import OffersList from "@/components/offers/OffersList";
import PageSchemas from "@/components/seo/PageSchemas";
import PageFaq from "@/components/seo/PageFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("offers", { title: "Special Offers" }, "/offers");
}

export default async function OffersPage() {
  const offers = await getOffers();

  return (
    <main id="main-content">
      <PageSchemas slug="offers" />
      <BannerHeader slug="offers" title="Special Offers" subtitle="Exclusive Deals Crafted for You" />
      <OffersList offers={offers} />
      <PageFaq slug="offers" />
    </main>
  );
}
