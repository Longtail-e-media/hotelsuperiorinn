import { SECTIONS } from "@/config/sections";
import { SectionDetailPage, sectionDetailMetadata, sectionStaticParams } from "@/components/sections/SectionPages";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => sectionStaticParams(SECTIONS.events);

export async function generateMetadata({ params }: Props) {
  return sectionDetailMetadata(SECTIONS.events, (await params).slug);
}

export default async function Page({ params }: Props) {
  return <SectionDetailPage section={SECTIONS.events} slug={(await params).slug} />;
}
