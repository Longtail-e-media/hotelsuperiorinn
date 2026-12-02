import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getOffers, findOfferBySlug } from "@/lib/data";
import { buildBreadcrumbSchema, buildOfferSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import OfferDetail from "@/components/offers/OfferDetail";

interface OfferPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const offers = await getOffers();
  return offers.map((offer) => ({ slug: offer.slug }));
}

export async function generateMetadata({ params }: OfferPageProps): Promise<Metadata> {
  const { slug } = await params;
  const offer = await findOfferBySlug(slug);
  if (!offer) return buildMetadata("offer", {}, `/offers/${slug}`);
  return buildMetadata(
    "offer",
    { title: offer.title, description: offer.summary, image: offer.image },
    `/offers/${slug}`
  );
}

export default async function OfferPage({ params }: OfferPageProps) {
  const { slug } = await params;
  const offer = await findOfferBySlug(slug);
  if (!offer) notFound();

  const allOffers = await getOffers();
  const otherOffers = allOffers.filter((o) => o.slug !== slug).slice(0, 3);

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Offers", path: "/offers" },
            { name: offer.title, path: `/offers/${slug}` },
          ]),
          await buildOfferSchema(offer, `/offers/${slug}`),
        ]}
      />
      <OfferDetail offer={offer} otherOffers={otherOffers} />
    </main>
  );
}
