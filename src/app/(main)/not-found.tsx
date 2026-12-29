import { Metadata } from "next";
import NotFoundClient from "@/components/ui/NotFoundClient";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: true },
};

// notFound() from any (main) page lands here, already inside the shell of (main)/layout.
// (The root not-found.tsx covers URLs no route matches and brings its own shell.)
export default function NotFound() {
  return (
    <main id="main-content">
      <NotFoundClient />
    </main>
  );
}
