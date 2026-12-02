import { Cormorant_Garamond, Open_Sans } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ScrollTop from "@/components/ui/ScrollTop";
import MobileCta from "@/components/ui/MobileCta";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cormorant", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-opensans", display: "swap" });

// Header, footer and fonts shared by every public page (the (main) group and the 404). The /under-construction
// holding page has its own layout and does not use this.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${cormorant.variable} ${openSans.variable} bg-white font-body text-[15px] leading-7 text-mute [font-variation-settings:normal] max-lg:pb-[66px]`}>
      {/* icon font only (Font Awesome Pro); React 19 hoists this into <head> */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/css/plugins/font-awesome-pro.css" precedence="icons" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[10001] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <ScrollTop />
      <Navbar />
      <div className="max-lg:pt-[72px]">{children}</div>
      <Footer />
      <MobileCta />
    </div>
  );
}
