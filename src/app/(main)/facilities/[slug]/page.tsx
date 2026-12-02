import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getFacilities, findFacilityBySlug } from "@/lib/data";
import { buildBreadcrumbSchema, buildFacilitySchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import FacilityDetail from "@/components/facilities/FacilityDetail";

interface FacilityPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const facilities = await getFacilities();
  return facilities.map((facility) => ({ slug: facility.slug }));
}

export async function generateMetadata({ params }: FacilityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const facility = await findFacilityBySlug(slug);
  if (!facility) return buildMetadata("facility", {}, `/facilities/${slug}`);
  return buildMetadata(
    "facility",
    { title: facility.title, description: facility.summary, image: facility.images[0] },
    `/facilities/${slug}`
  );
}

export default async function FacilityPage({ params }: FacilityPageProps) {
  const { slug } = await params;
  const facility = await findFacilityBySlug(slug);
  if (!facility) notFound();

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Facilities", path: "/facilities" },
            { name: facility.title, path: `/facilities/${slug}` },
          ]),
          await buildFacilitySchema(facility, `/facilities/${slug}`),
        ]}
      />
      <FacilityDetail facility={facility} />
    </main>
  );
}
