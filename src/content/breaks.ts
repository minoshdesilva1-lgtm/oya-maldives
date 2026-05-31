export type Break = {
  name: string;
  type: string;
  level: string;
  distance: string;
  highlight?: boolean;
};

export const breaks: Break[] = [
  {
    name: "Jailbreaks",
    type: "Right reef",
    level: "Int / Adv",
    distance: "Paddle / short boat",
    highlight: true,
  },
  { name: "Sultans", type: "Right reef", level: "All", distance: "Short boat" },
  { name: "Honkys", type: "Left reef", level: "Int", distance: "Short boat" },
  { name: "Cokes", type: "Left reef", level: "Adv", distance: "Boat" },
  { name: "Chickens", type: "Left reef", level: "Adv", distance: "Boat" },
];

export type SeasonMonth = {
  month: string;
  good: boolean;
  peak: boolean;
};

/** Best surf Mar–Oct; biggest swells Jun–Aug (BRIEF §1). */
export const season: SeasonMonth[] = [
  { month: "Jan", good: false, peak: false },
  { month: "Feb", good: false, peak: false },
  { month: "Mar", good: true, peak: false },
  { month: "Apr", good: true, peak: false },
  { month: "May", good: true, peak: false },
  { month: "Jun", good: true, peak: true },
  { month: "Jul", good: true, peak: true },
  { month: "Aug", good: true, peak: true },
  { month: "Sep", good: true, peak: false },
  { month: "Oct", good: true, peak: false },
  { month: "Nov", good: false, peak: false },
  { month: "Dec", good: false, peak: false },
];
