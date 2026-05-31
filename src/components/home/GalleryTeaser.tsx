import SectionHeader from "@/components/ui/SectionHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import Clothesline from "@/components/ui/Clothesline";
import Polaroid from "@/components/ui/Polaroid";

const shots = [
  { src: "/images/terrace-lounge.webp", caption: "Terrace", tilt: -4, alt: "Terrace lounge with raffia pendant lamps and cane chairs" },
  { src: "/images/room-cane-warm.webp", caption: "Rooms", tilt: 3, alt: "Warm golden room with a rattan headboard" },
  { src: "/images/common-pingpong.webp", caption: "Connect", tilt: -2.5, alt: "Common area with a blue ping-pong table" },
  { src: "/images/restaurant-burger.webp", caption: "Restaurant", tilt: 4, alt: "A burger and fries on a wooden board" },
  { src: "/images/palm-detail.webp", caption: "Island", tilt: -3.5, alt: "Palm trunk with orange coconut fruit" },
  { src: "/images/signage-bougainvillea.webp", caption: "Welcome", tilt: 2.5, alt: "OYA signage with bougainvillea" },
];

export default function GalleryTeaser() {
  return (
    <section className="section-pad content-px relative overflow-hidden">
      <div className="maxw">
        <SectionHeader eyebrow="moments" title="Life at OYA" />

        <Clothesline className="mt-16">
          {shots.map((s) => (
            <Polaroid
              key={s.src}
              src={s.src}
              alt={s.alt}
              caption={s.caption}
              tilt={s.tilt}
              className="w-[clamp(140px,21vw,210px)]"
            />
          ))}
        </Clothesline>

        <div className="mt-16 flex justify-center">
          <ArrowPill href="/gallery" size="lg">
            Explore more
          </ArrowPill>
        </div>
      </div>
    </section>
  );
}
