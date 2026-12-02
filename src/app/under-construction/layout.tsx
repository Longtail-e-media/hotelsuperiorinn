import { Instrument_Serif, Archivo, Pinyon_Script } from "next/font/google";
import "../globals.css";

// The holding page has its own fonts; the public pages load theirs in components/layout/SiteShell.tsx.
// Type system modelled on era-residence.com, whose fonts (Ambroise Francois, Maison Neue Extended,
// Sloop Script) are paid Adobe/commercial faces - these are the closest free equivalents:
//   display : narrow high-contrast serif, always set in capitals      -> Instrument Serif
//   body    : wide ("extended") grotesque                              -> Archivo, width axis pushed to 125
//   accent  : formal script for the odd highlighted word               -> Pinyon Script
// To change the display face later, only --font-display-serif below needs to point at another font.
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display-serif",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export default function UnderConstructionLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${archivo.variable} ${script.variable} antialiased`}>{children}</div>;
}
