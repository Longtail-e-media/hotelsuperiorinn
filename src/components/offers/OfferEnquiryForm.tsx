"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Recaptcha from "@/components/ui/Recaptcha";
import { FORMS_URL } from "@/config/site";

const todayISO = () => new Date().toISOString().split("T")[0];

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number").regex(/^[0-9+\-\s]+$/, "Digits, spaces, + or - only"),
  checkin_date: z.string().min(1, "Please pick a check-in date").refine((v) => v >= todayISO(), "Check-in cannot be in the past"),
  message: z.string().min(5, "Please enter a short message"),
});
type Values = z.infer<typeof schema>;

const input = "w-full rounded-xl border bg-parchment px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-[#9a9a9a] focus:border-brass focus:ring-[3px] focus:ring-brass/20";

/** Offer enquiry / booking form. With a rate it also totals the stay and offers Pay Now (hand-off to the HBL payment
 *  gateway) or Pay Later. Both paths are posted to the CMS's booking_mail.php with the reCAPTCHA token, which the CMS
 *  checks before it saves anything or opens the gateway. */
export default function OfferEnquiryForm({ title, rate, currency }: { title: string; rate: number; currency: string }) {
  const today = useSyncExternalStore(() => () => {}, todayISO, () => ""); // the visitor's own date, "" while rendering on the server
  const [people, setPeople] = useState(1);
  const [pay, setPay] = useState<"now" | "later">("now");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [gatewayHtml, setGatewayHtml] = useState<string | null>(null);
  const captcha = useRef<ReCAPTCHA>(null);
  const gateway = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) });
  const total = people * rate;

  // The CMS answers Pay Now with a hidden <form> that posts to the gateway. innerHTML never runs its inline script,
  // so once it is in the page we submit the form ourselves.
  useEffect(() => {
    if (gatewayHtml) gateway.current?.querySelector<HTMLFormElement>('form[name="hblform"]')?.submit();
  }, [gatewayHtml]);

  const onSubmit = async (v: Values) => {
    if (!token) return setError("Please complete the reCAPTCHA.");
    setError("");
    try {
      const res = await fetch(`${FORMS_URL}/booking_mail.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullname: v.name,
          email: v.email,
          phone: v.phone,
          checkin_date: v.checkin_date,
          message: v.message,
          offer_title: title,
          "g-recaptcha-response": token,
          // booking_mail.php only saves and confirms on exactly "pay_later"; anything else returns the gateway form.
          // An offer without a rate has nothing to pay, so it is always an enquiry.
          ...(rate > 0
            ? {
                no_of_people: String(people),
                adults_book: String(people),
                total__pax: String(people),
                room_price: rate.toFixed(2),
                total_amount: total.toFixed(2),
                currency,
                payment_type: pay === "later" ? "pay_later" : "pay_now",
              }
            : { payment_type: "pay_later" }),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json().catch(() => null);
      if (data?.payment_form && data?.payment_content) return setGatewayHtml(data.payment_content);
      setSent(true);
      reset();
    } catch {
      setError("Something went wrong. Please try again later.");
    } finally {
      captcha.current?.reset(); // a token only works once
      setToken(null);
    }
  };

  const cls = (n: keyof Values) => `${input} ${errors[n] ? "border-red-500" : "border-sand-soft"}`;
  const err = (n: keyof Values) => errors[n] && <span className="mt-1 block text-[13px] text-red-600">{errors[n]?.message}</span>;

  if (sent)
    return (
      <div role="status" className="rounded-2xl bg-emerald-50 p-6 text-center text-emerald-900">
        <i className="fa-light fa-circle-check mb-2 text-4xl" aria-hidden="true" />
        <p className="font-heading text-2xl font-semibold">Thank you!</p>
        <p className="mt-1 text-sm">Your enquiry has been sent. We&apos;ll contact you soon.</p>
        <button type="button" onClick={() => setSent(false)} className="hs-btn hs-btn-ghost mt-4 !px-6 !py-2.5 !text-xs">
          Send another enquiry
        </button>
      </div>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-3.5">
      {rate > 0 && (
        <div className="grid gap-3 rounded-2xl border border-sand-soft bg-parchment p-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold uppercase tracking-[0.1em] text-mute">
              No. of people
              <input
                type="number"
                min={1}
                value={people}
                onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))}
                className={`${input} mt-1.5 border-sand-soft bg-white`}
              />
            </label>
            <div className="text-xs font-semibold uppercase tracking-[0.1em] text-mute">
              Rate / person
              <p className="mt-1.5 rounded-xl border border-sand-soft bg-white px-4 py-3 text-[15px] font-normal normal-case tracking-normal text-ink">
                {currency} {rate.toFixed(2)}
              </p>
            </div>
          </div>
          <p className="flex items-center justify-between border-t border-sand-soft pt-3 text-sm">
            Total
            <strong className="font-heading text-2xl font-semibold text-ink">
              {currency} {total.toFixed(2)}
            </strong>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(["now", "later"] as const).map((o) => (
              <button
                key={o}
                type="button"
                aria-pressed={pay === o}
                onClick={() => setPay(o)}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${pay === o ? "border-charcoal bg-charcoal text-white" : "border-sand-soft bg-white text-charcoal hover:border-brass"}`}
              >
                Pay {o === "now" ? "now" : "later"}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <input type="text" placeholder="Full name *" aria-label="Full name" className={cls("name")} {...register("name")} />
        {err("name")}
      </div>
      <div>
        <input type="email" placeholder="Email *" aria-label="Email" className={cls("email")} {...register("email")} />
        {err("email")}
      </div>
      <div>
        <input type="tel" placeholder="Phone *" aria-label="Phone" className={cls("phone")} {...register("phone")} />
        {err("phone")}
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.1em] text-mute" htmlFor="offer-checkin">
          Check-in date *
        </label>
        <input id="offer-checkin" type="date" min={today} className={cls("checkin_date")} {...register("checkin_date")} />
        {err("checkin_date")}
      </div>
      <div>
        <textarea rows={3} placeholder="Message *" aria-label="Message" className={cls("message")} {...register("message")} />
        {err("message")}
      </div>

      <Recaptcha ref={captcha} onChange={setToken} />
      {error && (
        <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      <button type="submit" disabled={isSubmitting || !!gatewayHtml} className="hs-btn w-full disabled:opacity-60">
        {isSubmitting || gatewayHtml ? "Processing..." : rate > 0 && pay === "now" ? "Proceed to payment" : "Send enquiry"}
      </button>

      {gatewayHtml && <div ref={gateway} dangerouslySetInnerHTML={{ __html: gatewayHtml }} />}
    </form>
  );
}
