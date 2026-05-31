export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  /** layout weight in the masonry grid */
  span?: "tall" | "wide" | "normal";
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/surf-break.webp",
    alt: "The surf break off Himmafushi with surfers in the lineup and a shade hut on the sand",
    caption: "The lineup",
    span: "wide",
  },
  {
    src: "/images/room-clean.webp",
    alt: "Bright OYA bedroom with a cane headboard and white bedding",
    caption: "Rooms",
    span: "tall",
  },
  {
    src: "/images/terrace-lounge.webp",
    alt: "Terrace lounge with raffia fringe pendant lamps and cane chairs",
    caption: "Terrace",
  },
  {
    src: "/images/common-pingpong.webp",
    alt: "Common area with a blue ping-pong table and cane chairs",
    caption: "Connect",
  },
  {
    src: "/images/restaurant-burger.webp",
    alt: "A double cheeseburger and a basket of fries on a wooden board",
    caption: "OYA Restaurant",
    span: "tall",
  },
  {
    src: "/images/room-cane-warm.webp",
    alt: "Warm, golden-lit room with a rattan headboard",
    caption: "Golden hour",
  },
  {
    src: "/images/palm-detail.webp",
    alt: "Palm trunk with orange coconut fruit against glass railing",
    caption: "Island detail",
  },
  {
    src: "/images/signage-bougainvillea.webp",
    alt: "Wooden OYA Maldives signage with pink bougainvillea on a white wall",
    caption: "Welcome",
    span: "wide",
  },
  {
    src: "/images/exterior-sign.webp",
    alt: "White building corner with the wooden OYA Maldives sign and plants",
    caption: "Arrivals",
  },
];

/** Photos the owner still needs to supply — surfaced as labelled placeholders. */
export const galleryPlaceholders = [
  "Sunset on the beach / jetty walk",
  "Surfer carrying a board to the paddle-out",
  "OYA Restaurant breakfast spread",
];
