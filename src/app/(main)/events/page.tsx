import { SECTIONS } from "@/config/sections";
import { SectionListPage, sectionListMetadata } from "@/components/sections/SectionPages";

export const generateMetadata = () => sectionListMetadata(SECTIONS.events);

export default function Page() {
  return <SectionListPage section={SECTIONS.events} />;
}
