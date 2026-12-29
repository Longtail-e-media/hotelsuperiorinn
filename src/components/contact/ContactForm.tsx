"use client";

import { useRef, useState } from "react";
import type ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Recaptcha from "@/components/ui/Recaptcha";
import { FORMS_URL } from "@/config/site";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  phone: z
    .string()
    .regex(
      /^\d{7,}$/,
      "Please enter a valid phone number (digits only, at least 7)",
    ),
  address: z.string().min(3, "Please enter your address"),
  message: z.string().min(5, "Please enter a short message"),
});

type FormValues = z.infer<typeof schema>;

const input =
  "w-full rounded-xl border bg-parchment px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-[#9a9a9a] focus:border-brass focus:ring-[3px] focus:ring-brass/20";

// Contact enquiry form (zod schema + react-hook-form).
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState("");
  const captcha = useRef<ReCAPTCHA>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  // The CMS handler checks the reCAPTCHA token itself and sends the mail.
  const onSubmit = async (values: FormValues) => {
    if (!token) return setError("Please complete the reCAPTCHA.");
    setError("");
    try {
      const res = await fetch(`${FORMS_URL}/enquery_mail_contact.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, "g-recaptcha-response": token }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSent(true);
      reset();
    } catch {
      setError("Something went wrong. Please try again later.");
    } finally {
      captcha.current?.reset(); // a token only works once
      setToken(null);
    }
  };

  const cls = (name: keyof FormValues) =>
    `${input} ${errors[name] ? "border-red-500" : "border-sand-soft"}`;
  const fieldError = (name: keyof FormValues) =>
    errors[name] && (
      <span className="mt-1 block text-[13px] text-red-600">
        {errors[name]?.message}
      </span>
    );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="h-full overflow-hidden rounded-3xl bg-white shadow-card"
    >
      <div className="px-8 pt-8 sm:px-10 sm:pt-10">
        <h2 className="font-heading text-3xl font-medium text-ink">
          Send us a message
        </h2>
        <p className="mt-2 text-sm">We usually reply within one working day.</p>
      </div>
      <div className="grid gap-4 p-8 sm:p-10 sm:pt-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <input
              type="text"
              placeholder="Name *"
              aria-label="Name"
              className={cls("name")}
              {...register("name")}
            />
            {fieldError("name")}
          </div>
          <div>
            <input
              type="email"
              placeholder="Email *"
              aria-label="Email"
              className={cls("email")}
              {...register("email")}
            />
            {fieldError("email")}
          </div>
        </div>
        <div>
          <input
            type="text"
            inputMode="numeric"
            placeholder="Phone *"
            aria-label="Phone"
            className={cls("phone")}
            {...register("phone", {
              onChange: (e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, "")),
            })}
          />
          {fieldError("phone")}
        </div>
        <div>
          <input
            type="text"
            placeholder="Address *"
            aria-label="Address"
            className={cls("address")}
            {...register("address")}
          />
          {fieldError("address")}
        </div>
        <div>
          <textarea
            rows={6}
            placeholder="Message"
            aria-label="Message"
            className={cls("message")}
            {...register("message")}
          />
          {fieldError("message")}
        </div>
        <Recaptcha ref={captcha} onChange={setToken} />
        {error && (
          <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="hs-btn justify-self-start !px-9 disabled:opacity-60"
        >
          <i className="fa-light fa-paper-plane" aria-hidden="true" />{" "}
          {isSubmitting ? "Processing..." : "Submit"}
        </button>
        {sent && (
          <div
            role="status"
            className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            Thank you for reaching out — we&apos;ll get back to you shortly.
          </div>
        )}
      </div>
    </form>
  );
}
