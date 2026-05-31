import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import Reveal from "@/components/ui/Reveal";
import TornEdge from "@/components/ui/TornEdge";
import SeasonStrip from "@/components/ui/SeasonStrip";
import { breaks } from "@/content/breaks";
import { waLink } from "@/content/site";

export const metadata: Metadata = {
  title: "The Surf",
  description:
    "Himmafushi sits beside Jailbreaks, a famous right-hand reef break, with Sultans, Honkys, Cokes and more a short boat ride away. Best season March–October.",
};

const surfCta = waLink(
  "Hi OYA Maldives! I'd like to plan a surf trip — can you help with dates and breaks?",
);

export default function SurfPage() {
  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="the waves"
        title="Surfing Himmafushi"
        tone="lagoon"
        lead="Wake up beside one of the Maldives' most famous waves. Jailbreaks is an easy paddle off the island, and a short boat ride opens up a whole atoll of world-class reef breaks."
      />

      {/* hero image */}
      <section className="content-px">
        <Reveal className="maxw relative h-[clamp(320px,48vw,600px)] overflow-hidden rounded-image shadow-lift">
          <TornEdge edge="top" height={36} />
          <Image
            src="/images/surf-break.webp"
            alt="The reef break off Himmafushi with surfers waiting in the lineup"
            fill
            priority
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="object-cover"
          />
        </Reveal>
      </section>

      {/* Jailbreaks writeup */}
      <section className="section-pad content-px">
        <div className="maxw grid gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="eyebrow text-[2.2rem] text-honey">the home break</p>
            <h2 className="display mt-1 text-[clamp(2.2rem,5vw,3.6rem)] text-lagoon">
              Jailbreaks
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-teak-muted">
              A long, fast right-hand reef break with three connecting take-off
              zones and barrel sections when it&rsquo;s on. Best suited to
              intermediate and advanced surfers, it&rsquo;s an easy paddle-out
              straight from the island — no early boat required.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-teak-muted">
              When you want variety, a short boat ride reaches Sultans, Honkys,
              Cokes, Chickens and Ninjas. Our team knows the tides and can point
              you to the right wave for the day.
            </p>
          </div>

          <div className="rounded-card bg-chalk-2 p-6 shadow-soft sm:p-8">
            <h3 className="label text-lagoon">Season at a glance</h3>
            <p className="mt-2 text-sm text-teak-muted">
              Best surf runs March–October, with the biggest swells from June to
              August. Shoulder months are quieter and friendlier for improvers.
            </p>
            <div className="mt-6">
              <SeasonStrip />
            </div>
          </div>
        </div>
      </section>

      {/* breaks table */}
      <section className="content-px">
        <div className="maxw">
          <p className="eyebrow text-[2.2rem] text-honey">the lineup</p>
          <h2 className="display mt-1 text-[clamp(1.9rem,4vw,2.8rem)] text-teak">
            Nearby breaks
          </h2>
          <div className="mt-6 overflow-hidden rounded-card border hairline">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-sand text-teak">
                  <Th>Break</Th>
                  <Th>Type</Th>
                  <Th>Level</Th>
                  <Th>Distance</Th>
                </tr>
              </thead>
              <tbody>
                {breaks.map((b) => (
                  <tr
                    key={b.name}
                    className={`border-t hairline ${
                      b.highlight ? "bg-lagoon/10" : "bg-chalk-2"
                    }`}
                  >
                    <td className="px-4 py-4 font-semibold text-teak">
                      {b.name}
                      {b.highlight && (
                        <span className="ml-2 rounded-pill bg-lagoon px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide text-white">
                          home
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-teak-muted">{b.type}</td>
                    <td className="px-4 py-4 text-teak-muted">{b.level}</td>
                    <td className="px-4 py-4 text-teak-muted">{b.distance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* getting there */}
      <section className="section-pad content-px">
        <div className="maxw grid gap-6 rounded-card bg-sand p-8 sm:grid-cols-3 sm:p-12">
          <Fact k="From the airport">
            ~20 minutes by speedboat from Malé International (MLE), or the local
            ferry. We&rsquo;ll help arrange your transfer.
          </Fact>
          <Fact k="To the water">
            A 10–15 minute walk to the beach and jetty — boards and bags welcome.
          </Fact>
          <Fact k="Local know-how">
            Tides, swell and crowd tips from people who surf here every day.
          </Fact>
        </div>
      </section>

      {/* CTA */}
      <section className="content-px text-center">
        <p className="eyebrow text-[2.4rem] text-honey">let&rsquo;s get you out there</p>
        <h2 className="display mx-auto mt-1 max-w-2xl text-[clamp(2rem,5vw,3.6rem)] text-lagoon">
          Plan your surf trip
        </h2>
        <div className="mt-8 flex justify-center">
          <ArrowPill href={surfCta} variant="lagoon" size="lg">
            Plan your surf trip on WhatsApp
          </ArrowPill>
        </div>
      </section>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">
      {children}
    </th>
  );
}

function Fact({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="label text-clay">{k}</h3>
      <p className="mt-2 text-sm leading-relaxed text-teak">{children}</p>
    </div>
  );
}
