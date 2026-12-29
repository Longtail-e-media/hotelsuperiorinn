"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Confirmation {
  approved: boolean;
  message?: string;
  data?: { currency?: string; paid_amount?: string; transaction_ref?: string; transaction_date?: string };
}

// The payment gateway sends the visitor back here with the whole result as base64 JSON in ?data=. The CMS has already
// verified the transaction on its server before redirecting, so this only decodes and shows it (never trusts it for
// anything else). atob gives a binary string, so decode it as UTF-8 to keep non-ASCII names intact.
function decode(encoded: string | null): Confirmation | null {
  if (!encoded) return null;
  try {
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))));
  } catch {
    return null;
  }
}

export default function PaymentResult() {
  const encoded = useSearchParams().get("data");
  const result = useMemo(() => decode(encoded), [encoded]);
  const ok = result?.approved === true;
  const d = result?.data;
  const rows = [
    ["Reference", d?.transaction_ref],
    ["Amount", d?.paid_amount && `${d.currency ?? ""} ${d.paid_amount}`.trim()],
    ["Date", d?.transaction_date],
  ].filter((r): r is [string, string] => !!r[1]);

  return (
    <div role="status" className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-card sm:p-10">
      <span className={`mx-auto mb-5 grid size-16 place-items-center rounded-full text-3xl ${ok ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"}`}>
        <i className={`fa-regular ${ok ? "fa-check" : "fa-xmark"}`} aria-hidden="true" />
      </span>
      <h1 className="font-heading text-3xl font-semibold text-ink">{!result ? "Something went wrong" : ok ? "Payment successful" : "Payment not completed"}</h1>
      <p className="mt-3">
        {!result
          ? "We couldn't confirm your payment. Please contact us if you were charged."
          : result.message || (ok ? "Your payment has been received. Thank you!" : "Your payment was cancelled or did not go through.")}
      </p>
      {ok && rows.length > 0 && (
        <dl className="mt-6 grid gap-2 border-t border-sand-soft pt-5 text-left text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="text-mute">{k}</dt>
              <dd className="font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      <Link href={ok ? "/" : !result ? "/contact" : "/offers"} className="hs-btn mt-7">
        {ok ? "Back to home" : !result ? "Contact us" : "Back to offers"}
      </Link>
    </div>
  );
}
