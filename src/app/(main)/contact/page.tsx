import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import BannerHeader from "@/components/ui/BannerHeader";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";
import MapEmbed from "@/components/contact/MapEmbed";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("contact", { title: "Contact Us" }, "/contact");
}

export default function ContactPage() {
  return (
    <main id="main-content">
      <BannerHeader title="Contact us" />
      <section className="py-20 lg:py-28">
        <div className="wrap">
          <SectionHeading sub="Contact" title="We'd love to hear from you" className="mb-12" />
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ContactInfo />
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
          <div className="mt-8">
            <MapEmbed />
          </div>
        </div>
      </section>
    </main>
  );
}
