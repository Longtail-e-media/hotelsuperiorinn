import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getOffers } from "@/lib/data";
import BannerHeader from "@/components/ui/BannerHeader";
import OffersList from "@/components/offers/OffersList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("offers", { title: "Special Offers" }, "/offers");
}

export default async function OffersPage() {
  const offers = await getOffers();

  return (
    <main id="main-content">
      <BannerHeader title="Special Offers" subtitle="Exclusive Deals Crafted for You" />
      <OffersList offers={offers} />
    </main>
  );
}
