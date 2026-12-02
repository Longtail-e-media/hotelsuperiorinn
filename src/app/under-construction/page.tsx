import { Metadata } from "next";
import UnderConstruction from "@/components/construction/UnderConstruction";

export const metadata: Metadata = {
  // Root layout's title.template (`%s | ${site.name}`) appends the site
  // name automatically — don't repeat it here.
  title: "Under Construction",
  robots: { index: false, follow: false },
};

export default function UnderConstructionPage() {
  return <UnderConstruction />;
}
