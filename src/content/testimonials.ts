export type Testimonial = {
  quote: string;
  name: string;
  trip: string;
  date: string;
  initials: string;
};

// TODO: replace with verified guest reviews from Tripadvisor/Google.
// These are original placeholder stand-ins (BRIEF §8) — do not present as real
// third-party reviews. Faces are intentionally avoided in favour of monograms.
export const testimonials: Testimonial[] = [
  {
    quote:
      "A calm, healing stay — clean, thoughtful rooms and the open sandy gathering space made it feel like home.",
    name: "A. R.",
    trip: "Travelled with family",
    date: "2026",
    initials: "AR",
  },
  {
    quote:
      "Brand-new and beautifully done. Comfy king bed, great food, and an easy walk to the surf. I'll be back.",
    name: "J. M.",
    trip: "Solo trip",
    date: "2026",
    initials: "JM",
  },
  {
    quote:
      "Spotless rooms, the warmest hosts, and the peaceful island sound of nature. Highly recommend.",
    name: "N. N.",
    trip: "Couple",
    date: "2026",
    initials: "NN",
  },
  {
    quote:
      "Cozy, refreshing and close to the beach and jetty — perfect for a small group of friends.",
    name: "F. S.",
    trip: "Friends",
    date: "2026",
    initials: "FS",
  },
];
