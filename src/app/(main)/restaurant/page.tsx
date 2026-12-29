import { SECTIONS } from "@/config/sections";
import { SectionListPage, sectionListMetadata } from "@/components/sections/SectionPages";

export const generateMetadata = () => sectionListMetadata(SECTIONS.restaurant);

export default function Page() {
  return <SectionListPage section={SECTIONS.restaurant} />;
}
