import { SECTIONS } from "@/config/sections";
import { SectionDetailPage, sectionDetailMetadata, sectionStaticParams } from "@/components/sections/SectionPages";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => sectionStaticParams(SECTIONS.rooms);

export async function generateMetadata({ params }: Props) {
  return sectionDetailMetadata(SECTIONS.rooms, (await params).slug);
}

export default async function Page({ params }: Props) {
  return <SectionDetailPage section={SECTIONS.rooms} slug={(await params).slug} />;
}
