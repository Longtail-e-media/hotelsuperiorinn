import { Suspense } from "react";
import type { Metadata } from "next";
import PaymentResult from "@/components/offers/PaymentResult";

// A per-order page that must never be indexed.
export const metadata: Metadata = { title: "Payment", robots: { index: false, follow: false } };

// useSearchParams() in PaymentResult needs a Suspense boundary.
export default function PaymentResultPage() {
  return (
    <main id="main-content" className="grid min-h-[70svh] place-items-center bg-linen px-5 py-32">
      <Suspense fallback={<p>Loading…</p>}>
        <PaymentResult />
      </Suspense>
    </main>
  );
}
