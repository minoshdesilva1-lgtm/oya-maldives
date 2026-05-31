/** Single source of truth for brand facts, contact + nav (BRIEF §1, §5). */

export const WHATSAPP_NUMBER = "+960 767 0101";
const WA_DIGITS = "9607670101";

/** Build a wa.me deep-link with a prefilled message. */
export function waLink(
  message = "Hi OYA Maldives, I'd like to check availability",
): string {
  return `https://wa.me/${WA_DIGITS}?text=${encodeURIComponent(message)}`;
}

export const site = {
  name: "OYA",
  fullName: "OYA Maldives",
  tagline: "Surf. Explore. Connect.",
  priceFrom: 81,
  rating: "5.0",
  whatsapp: WHATSAPP_NUMBER,
  whatsappLink: waLink(),
  instagram: "https://instagram.com/oyamaldives",
  instagramHandle: "@oyamaldives",
  tripadvisor: "https://www.tripadvisor.com/",
  address: {
    lines: [
      "Lucky Life, Mirihi Magu",
      "K. Himmafushi",
      "North Malé Atoll, Maldives",
    ],
  },
  mission:
    "An eco-conscious surf guesthouse on Himmafushi — surf, explore, connect.",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Surf", href: "/surf" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
] as const;

export const socials = [
  { label: "Instagram", href: "https://instagram.com/oyamaldives" },
  { label: "WhatsApp", href: waLink() },
  { label: "Tripadvisor", href: site.tripadvisor },
] as const;

/** The three brand pillars (BRIEF §8). */
export const pillars = [
  {
    key: "surf",
    title: "Surf",
    copy: "Wake up beside one of the Maldives' most famous waves and chase clean walls all season.",
  },
  {
    key: "explore",
    title: "Explore",
    copy: "Reefs, sandbanks, fishing dhonis and island life — the real Maldives, minutes away.",
  },
  {
    key: "connect",
    title: "Connect",
    copy: "Open sand gathering spaces and easy company turn strangers into a surf family.",
  },
] as const;
