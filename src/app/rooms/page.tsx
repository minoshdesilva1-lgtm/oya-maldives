import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import Reveal from "@/components/ui/Reveal";
import { rooms } from "@/content/rooms";
import { site, waLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Rooms & Rates",
  description:
    "Brand-new, spotless rooms at OYA Maldives — King beds, A/C, hot water, ensuite bathrooms, fridge, in-room coffee and fast WiFi. From $81 a night.",
};

const amenityGrid = [
  "King beds",
  "Air conditioning",
  "Hot water",
  "Ensuite bathrooms",
  "Mini fridge",
  "In-room coffee machine",
  "Fast WiFi",
  "Cane / rattan headboards",
  "Family rooms with bunk beds",
  "Daily housekeeping",
  "Terrace & lounge access",
  "Surf break info on tap",
];

export default function RoomsPage() {
  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="stay"
        title="Rooms & Rates"
        lead="New, spotless and modern — designed for an easy reset between sessions. Every room is built for calm, with the comforts you actually want and nothing you don't."
      />

      {/* alternating room rows */}
      <div className="content-px maxw mt-10 flex flex-col gap-20 sm:gap-28">
        {rooms.map((room, i) => (
          <Reveal
            key={room.slug}
            className={`grid items-center gap-10 lg:grid-cols-2 ${
              i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
            }`}
            as="article"
          >
            <figure className="relative h-[clamp(320px,44vw,520px)] overflow-hidden rounded-image shadow-lift">
              <Image
                src={room.image}
                alt={room.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
            </figure>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-teak">
                  {room.name}
                </h2>
                <p className="shrink-0 text-right">
                  <span className="block text-xs uppercase tracking-wider text-teak-muted">
                    from
                  </span>
                  <span className="serif text-3xl font-semibold text-clay">
                    ${room.priceFrom}
                  </span>
                  <span className="text-sm text-teak-muted">/night</span>
                </p>
              </div>

              <p className="mt-4 text-lg leading-relaxed text-teak-muted">
                {room.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {room.amenities.map((a) => (
                  <li
                    key={a}
                    className="rounded-pill bg-sand px-3.5 py-1.5 text-sm text-teak"
                  >
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ArrowPill
                  href={waLink(
                    `Hi OYA Maldives! I'd like to check availability for the ${room.name} (from $${room.priceFrom}/night).`,
                  )}
                  size="lg"
                >
                  Book the {room.name}
                </ArrowPill>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* amenities grid */}
      <section className="section-pad content-px">
        <div className="maxw rounded-card bg-chalk-2 p-8 shadow-soft sm:p-14">
          <p className="eyebrow text-[2.2rem] text-honey">everything you need</p>
          <h2 className="display mt-1 text-[clamp(1.8rem,4vw,2.8rem)] text-teak">
            In every stay
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-3">
            {amenityGrid.map((a) => (
              <li
                key={a}
                className="flex items-center gap-2.5 text-teak-muted"
              >
                <span className="text-clay" aria-hidden>
                  ◦
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* good to know */}
      <section className="content-px">
        <div className="maxw grid gap-6 rounded-card bg-sand p-8 sm:grid-cols-3 sm:p-12">
          <GoodToKnow title="Local island">
            Himmafushi is a real Maldivian village — modest dress is appreciated
            outside the bikini beach.
          </GoodToKnow>
          <GoodToKnow title="No alcohol">
            As a local island, no alcohol is served. Expect calm, friendly,
            family-style evenings.
          </GoodToKnow>
          <GoodToKnow title="Breakfast">
            Breakfast at OYA Restaurant is included on many rates — just ask when
            you book.
          </GoodToKnow>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad content-px text-center">
        <p className="eyebrow text-[2.4rem] text-honey">ready when you are</p>
        <h2 className="display mx-auto mt-1 max-w-2xl text-[clamp(2rem,5vw,3.6rem)]">
          Check your dates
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

function GoodToKnow({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="label text-clay">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-teak">{children}</p>
    </div>
  );
}
