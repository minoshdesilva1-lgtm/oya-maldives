import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Life at OYA Maldives — the surf, the rooms, the terrace, the restaurant and real island moments on Himmafushi.",
};

export default function GalleryPage() {
  return (
    <div className="pb-20">
      <PageHeader
        eyebrow="moments"
        title="Life at OYA"
        lead="A look around the house, the island and the water. Tap any photo to view it larger."
      />
      <section className="content-px maxw mt-8">
        <GalleryGrid />
      </section>
    </div>
  );
}
