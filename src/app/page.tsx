import Hero from "@/components/home/Hero";
import RoomsTeaser from "@/components/home/RoomsTeaser";
import WhyOya from "@/components/home/WhyOya";
import SurfSection from "@/components/home/SurfSection";
import AboutTeaser from "@/components/home/AboutTeaser";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import RestaurantStrip from "@/components/home/RestaurantStrip";
import TestimonialsStrip from "@/components/home/TestimonialsStrip";
import Faq from "@/components/home/Faq";
import ContactBook from "@/components/home/ContactBook";

export default function Home() {
  return (
    <>
      <Hero />
      <RoomsTeaser />
      <WhyOya />
      <SurfSection />
      <AboutTeaser />
      <GalleryTeaser />
      <RestaurantStrip />
      <TestimonialsStrip />
      <Faq />
      <ContactBook />
    </>
  );
}
