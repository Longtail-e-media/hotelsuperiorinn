import { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import NotFoundClient from "@/components/ui/NotFoundClient";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: true },
};

// Sits outside the (main) route group, so it renders the shell itself.
export default function NotFound() {
  return (
    <SiteShell>
      <main id="main-content">
        <NotFoundClient />
      </main>
    </SiteShell>
  );
}
