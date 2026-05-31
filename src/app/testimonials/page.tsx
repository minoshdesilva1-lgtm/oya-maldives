import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { testimonials } from "@/content/testimonials";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "What People Are Saying",
  description:
    "Guests on OYA Maldives — a calm, healing surf stay on Himmafushi. Rated 5.0 and #1 hostel in Himmafushi.",
};

export default function TestimonialsPage() {
  return (
    <div className="pb-16">
      <PageHeader
        eyebrow="guests"
        title="What people are saying"
        lead="Brand-new, warmly run, and already a favourite. Here's what our first guests have shared."
      />

      {/* trust strip */}
      <section className="content-px">
        <div className="maxw flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          <Badge>★ {site.rating} rating</Badge>
          <Badge>#1 hostel in Himmafushi</Badge>
          <Badge>Tripadvisor Travelers&rsquo; Choice</Badge>
        </div>
      </section>

      {/* review cards */}
      <section className="section-pad content-px">
        <RevealGroup className="maxw grid gap-6 sm:grid-cols-2" as="ul">
          {testimonials.map((t) => (
            <RevealItem
              key={t.name}
              as="li"
              className="flex h-full flex-col rounded-card bg-chalk-2 p-7 shadow-soft sm:p-9"
            >
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <blockquote className="serif mt-4 flex-1 text-2xl leading-snug text-teak">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-sm font-semibold text-clay"
                  style={{
                    background:
                      "radial-gradient(120% 120% at 30% 20%, var(--color-chalk), var(--color-sand) 60%, var(--color-sand-deep))",
                  }}
                  aria-hidden
                >
                  {t.initials}
                </span>
                <span>
                  <span className="block font-body text-sm font-semibold text-teak">
                    {t.name}
                  </span>
                  <span className="block text-xs text-teak-muted">
                    {t.trip} · {t.date}
                  </span>
                </span>
              </figcaption>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-teak-muted">
          {/* TODO: replace placeholders with verified guest reviews from Tripadvisor/Google */}
          Reviews shown are placeholders while we gather verified guest stories.
        </p>

        <div className="mt-8 flex justify-center">
          <ArrowPill href={site.tripadvisor} size="lg">
            Read on Tripadvisor
          </ArrowPill>
        </div>
      </section>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-pill bg-sand px-5 py-2 text-sm font-medium text-teak">
      {children}
    </span>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-honey" fill="currentColor" aria-hidden>
      <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" />
    </svg>
  );
}
