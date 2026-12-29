"use client";

import type { Ref } from "react";
import ReCAPTCHA from "react-google-recaptcha";

// Google reCAPTCHA v2 checkbox. `onChange` gets the token (null when it expires). A token works once, so a form calls
// `ref.current?.reset()` after every submit that reached the server.
export default function Recaptcha({ onChange, ref }: { onChange: (token: string | null) => void; ref?: Ref<ReCAPTCHA> }) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";
  if (!siteKey) return <p className="text-sm text-red-600">reCAPTCHA is not configured (NEXT_PUBLIC_RECAPTCHA_SITE_KEY).</p>;
  return (
    <div className="overflow-x-auto">
      <ReCAPTCHA ref={ref} sitekey={siteKey} onChange={onChange} />
    </div>
  );
}
