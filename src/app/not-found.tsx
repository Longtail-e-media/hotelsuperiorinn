import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";
import BannerHeader from "@/components/ui/BannerHeader";

// Sits outside the (main) route group, so it renders the shell itself.
export default function NotFound() {
  return (
    <SiteShell>
      <main id="main-content">
        <BannerHeader title="Page Not Found" />
        <section className="py-24 text-center">
          <div className="wrap">
            <p className="mb-8">The page you&apos;re looking for doesn&apos;t exist or may have moved.</p>
            <Link href="/" className="hs-btn">
              Back to Home
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
