import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  Pinyon_Script,
  Poppins,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import FloatingCard from "@/components/layout/FloatingCard";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

/* Display — loud uppercase headlines. SOFT + WONK axes give the
   hand-cut, high-contrast personality the reference leans on. */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

/* Script — gold eyebrows / subheads, always lowercase. */
const pinyon = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pinyon",
  display: "swap",
});

/* Body / UI. */
const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

/* Editorial serif — OYA wordmark + "promise" headlines. */
const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const SITE_URL = "https://oyamaldives.example";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "OYA Maldives — Surf. Explore. Connect.",
    template: "%s · OYA Maldives",
  },
  description:
    "A brand-new, eco-conscious surf guesthouse on Himmafushi, steps from the legendary Jailbreaks break. Calm rooms, real island life, and waves at your doorstep — from $81 a night.",
  keywords: [
    "OYA Maldives",
    "Himmafushi surf",
    "Jailbreaks",
    "Maldives surf guesthouse",
    "eco-conscious stay",
  ],
  openGraph: {
    title: "OYA Maldives — Surf. Explore. Connect.",
    description:
      "Eco-conscious surf guesthouse on Himmafushi, steps from Jailbreaks. From $81 a night.",
    url: SITE_URL,
    siteName: "OYA Maldives",
    images: [{ url: "/images/surf-break.jpg", width: 557, height: 752 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#33271c",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${pinyon.variable} ${poppins.variable} ${cormorant.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only rounded-pill bg-clay px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <FloatingCard>
            <Nav />
            <main id="main">{children}</main>
            <Footer />
          </FloatingCard>
        </SmoothScroll>
      </body>
    </html>
  );
}
