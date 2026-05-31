import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import Reveal, { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import TornEdge from "@/components/ui/TornEdge";
import PalmWatermark from "@/components/ui/PalmWatermark";
import { pillars, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "OYA is a design-led, eco-conscious surf guesthouse on Himmafushi — built for calm and connection. Surf. Explore. Connect.",
};

const icons: Record<string, React.ReactNode> = {
  surf: (
    <path d="M3 15c3 0 3-2 6-2s3 2 6 2 3-2 6-2M3 19c3 0 3-2 6-2s3 2 6 2 3-2 6-2M14 5c-4 1-7 4-8 8" />
  ),
  explore: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-2 5-4 1 2-5z" />
    </>
  ),
  connect: (
    <>
      <circle cx="8" cy="9" r="2.4" />
      <circle cx="16" cy="9" r="2.4" />
      <path d="M3.5 18c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4M12 18c0-2.5 2-4 4.5-4s4 1.3 4 3.6" />
    </>
  ),
};

export default function AboutPage() {
  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="about us"
        title="The OYA story"
        lead="A design-led, eco-conscious guesthouse made to feel like home on a quiet local island."
      />

      {/* torn-paper hero */}
      <section className="content-px">
        <Reveal className="maxw relative h-[clamp(300px,46vw,560px)] overflow-hidden rounded-image shadow-lift">
          <TornEdge edge="top" height={36} />
          <Image
            src="/images/exterior-sign.webp"
            alt="The white corner of the OYA Maldives building with its wooden sign and tropical plants"
            fill
            priority
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="object-cover"
          />
        </Reveal>
      </section>

      {/* story */}
      <section className="section-pad content-px">
        <div className="maxw max-w-3xl">
          <p className="serif text-[clamp(1.6rem,3vw,2.2rem)] leading-snug text-teak">
            OYA was built to slow you down — open sand spaces, rattan and teak,
            and the steady sound of nature. Brand-new and lovingly run, it sits
            lightly on Himmafushi and leans into real island life.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-teak-muted">
            We&rsquo;re a small guesthouse and restaurant on a local island in
            North Malé Atoll, steps from the legendary Jailbreaks break. Days
            here are simple: surf in the morning, share a long lunch, wander the
            village, and gather on the sand as the light goes gold. It&rsquo;s
            the kind of place you arrive at as a guest and leave as a friend.
          </p>
        </div>
      </section>

      {/* pillars */}
      <section className="content-px relative overflow-hidden">
        <PalmWatermark corner="top-right" size={520} className="hidden md:block" />
        <div className="maxw">
          <p className="eyebrow text-center text-[2.4rem] text-honey">
            what we&rsquo;re about
          </p>
          <h2 className="display mx-auto mb-12 mt-1 text-center text-[clamp(2rem,5vw,3.4rem)]">
            Surf. Explore. Connect.
          </h2>
          <RevealGroup className="grid gap-6 md:grid-cols-3">
            {pillars.map((p) => (
              <RevealItem
                key={p.key}
                className="rounded-card bg-chalk-2 p-8 text-center shadow-soft"
              >
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sand text-clay">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {icons[p.key]}
                  </svg>
                </span>
                <h3 className="display mt-5 text-2xl text-teak">{p.title}</h3>
                <p className="mt-3 text-teak-muted">{p.copy}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* eco + island */}
      <section className="section-pad content-px">
        <div className="maxw grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-card bg-sand p-8 sm:p-12">
            <p className="eyebrow text-[2rem] text-honey">our promise</p>
            <h2 className="display mt-1 text-[clamp(1.8rem,4vw,2.6rem)] text-teak">
              Eco-conscious by design
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-teak">
              OYA is low-impact and locally built, designed to tread gently on
              the island and its reef. We keep things simple, support the local
              community, and look after the place that gives us such good waves.
            </p>
          </Reveal>

          <Reveal className="rounded-card bg-lagoon/10 p-8 sm:p-12" delay={0.1}>
            <p className="eyebrow text-[2rem] text-honey">our island</p>
            <h2 className="display mt-1 text-[clamp(1.8rem,4vw,2.6rem)] text-lagoon">
              Himmafushi
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-teak">
              A friendly local island in North Malé Atoll, about 20 minutes from
              Malé by speedboat. Real village life, calm streets, and Jailbreaks
              right on the doorstep. Modest dress off the bikini beach, and no
              alcohol served — just easy, genuine island days.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="content-px text-center">
        <p className="eyebrow text-[2.4rem] text-honey">come see for yourself</p>
        <h2 className="display mx-auto mt-1 max-w-2xl text-[clamp(2rem,5vw,3.6rem)]">
          Stay with us
        </h2>
        <div className="mt-8 flex justify-center">
          <ArrowPill href={site.whatsappLink} size="lg">
            Book on WhatsApp
          </ArrowPill>
        </div>
      </section>
    </div>
  );
}
