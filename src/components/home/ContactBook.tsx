"use client";

import { useState } from "react";
import TapedNote from "@/components/ui/TapedNote";
import ArrowPill from "@/components/ui/ArrowPill";
import { site, waLink } from "@/content/site";

const fields = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@email.com" },
  { name: "dates", label: "Dates", type: "text", placeholder: "e.g. 12–18 Jun" },
  { name: "message", label: "Message", type: "text", placeholder: "Tell us about your trip" },
] as const;

export default function ContactBook() {
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agreed) {
      setError("Please agree to the privacy policy first.");
      return;
    }
    setError("");
    const data = new FormData(e.currentTarget);
    const name = (data.get("name") as string) || "";
    const email = (data.get("email") as string) || "";
    const dates = (data.get("dates") as string) || "";
    const message = (data.get("message") as string) || "";
    const composed =
      `Hi OYA Maldives! I'd like to check availability.` +
      (name ? `\nName: ${name}` : "") +
      (email ? `\nEmail: ${email}` : "") +
      (dates ? `\nDates: ${dates}` : "") +
      (message ? `\nMessage: ${message}` : "");
    window.open(waLink(composed), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="book" className="section-pad content-px relative overflow-hidden">
      <div className="maxw grid items-center gap-14 lg:grid-cols-2">
        {/* promise note */}
        <TapedNote className="mx-auto max-w-md lg:mx-0">
          <p className="eyebrow text-[2.4rem] leading-none text-honey">
            real island life. real waves.
          </p>
          <h2 className="serif mt-3 text-[clamp(2.2rem,5vw,3.4rem)] font-semibold uppercase leading-[1.05] text-teak">
            Come stay with us
          </h2>
          <p className="mt-5 text-base leading-relaxed text-teak-muted">
            Questions about rooms, the surf, or getting to the island? Leave your
            details and we&rsquo;ll reply on WhatsApp — usually within a few
            hours.
          </p>
          <dl className="mt-6 space-y-1.5 text-sm text-teak">
            <div className="flex gap-2">
              <dt className="label text-clay">WhatsApp</dt>
              <dd>{site.whatsapp}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="label text-clay">Instagram</dt>
              <dd>{site.instagramHandle}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="label text-clay">Island</dt>
              <dd>K. Himmafushi, North Malé Atoll</dd>
            </div>
          </dl>
        </TapedNote>

        {/* form */}
        <div>
          <p className="text-lg leading-relaxed text-teak-muted">
            Have questions about rooms, the surf, or your trip? Leave your details
            — our team will get back to you shortly.
          </p>
          <form onSubmit={onSubmit} className="mt-8 space-y-7" noValidate>
            {fields.map((f) => (
              <label key={f.name} className="block">
                <span className="font-body text-sm font-medium text-teak">
                  {f.label}:
                </span>
                <input
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  className="mt-2 w-full border-b border-sand-deep bg-transparent pb-2 text-teak outline-none transition-colors placeholder:text-teak-muted/50 focus:border-clay"
                />
              </label>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <label className="flex cursor-pointer items-center gap-3 text-sm text-teak-muted">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    if (e.target.checked) setError("");
                  }}
                  className="h-5 w-5 shrink-0 cursor-pointer accent-clay"
                />
                I agree with the privacy policy
              </label>
              <ArrowPill type="submit" size="lg">
                Book on WhatsApp
              </ArrowPill>
            </div>
            {error && (
              <p role="alert" className="text-sm font-medium text-clay">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
