import { Facility } from "@/types/content";
import DetailHeader from "@/components/ui/DetailHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import { getSiteInfo } from "@/lib/data";

// Facility page: photo-slider header, then the CMS description.
export default async function FacilityDetail({ facility }: { facility: Facility }) {
  const { name } = await getSiteInfo();
  return (
    <>
      <DetailHeader title={facility.title} images={facility.images} />
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading align="left" sub={name} title={facility.title} className="mb-8" />
          <div className="cms" dangerouslySetInnerHTML={{ __html: facility.description }} />
        </div>
      </section>
    </>
  );
}
