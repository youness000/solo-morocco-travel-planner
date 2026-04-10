export type Stat = {
  value: string;
  label: string;
  description: string;
};

export type FeatureItem = {
  label: string;
  title: string;
  description: string;
  details: string[];
};

export type SimpleNote = {
  title: string;
  description: string;
};

export const homeStats: Stat[] = [
  {
    value: "5",
    label: "core city ideas",
    description:
      "Enough variety to shape a one-week or ten-day route without overpacking it.",
  },
  {
    value: "4",
    label: "starter itineraries",
    description:
      "Routes sized for solo travelers who want balance between transit and downtime.",
  },
  {
    value: "1",
    label: "clear planning flow",
    description:
      "Home, cities, trips, essentials, and auth each have their own simple space.",
  },
];

export const cities: FeatureItem[] = [
  {
    label: "Arrival hub",
    title: "Marrakech",
    description:
      "A strong first base for solo travelers who want energy, food, riads, and easy Atlas day trips.",
    details: [
      "Stay 2 to 3 nights",
      "Best for first visits",
      "Medina, gardens, hammams",
    ],
  },
  {
    label: "Cultural depth",
    title: "Fes",
    description:
      "Choose Fes if you want old-city atmosphere, craft traditions, and a more history-heavy stop.",
    details: ["Stay 2 nights", "Best for culture", "Tanneries, madrasas, workshops"],
  },
  {
    label: "Mountain reset",
    title: "Chefchaouen",
    description:
      "A slower, photogenic stop in the Rif Mountains that works well after busier city days.",
    details: [
      "Stay 1 to 2 nights",
      "Best for calm pacing",
      "Blue streets, hikes, cafes",
    ],
  },
  {
    label: "Coastal pause",
    title: "Essaouira",
    description:
      "Use Essaouira to break up inland heat with ocean air, walkable streets, and a compact medina.",
    details: [
      "Stay 2 nights",
      "Best for wind-down time",
      "Seafood, surf, sunset ramparts",
    ],
  },
  {
    label: "Sahara access",
    title: "Merzouga",
    description:
      "The desert stop for travelers who want a dunes experience, starry skies, and one memorable overnight.",
    details: ["Stay 1 night", "Best for experience-led trips", "Camel trek, camp, sunrise"],
  },
];

export const trips: FeatureItem[] = [
  {
    label: "5 days",
    title: "Marrakech and Essaouira",
    description:
      "Split your time between a lively medina and a slower coast to keep the first Morocco trip manageable.",
    details: [
      "Days 1 to 3: Marrakech",
      "Days 4 to 5: Essaouira",
      "Best for easy pacing",
    ],
  },
  {
    label: "7 days",
    title: "Imperial cities loop",
    description:
      "Start in Casablanca or Rabat, then focus on Fes and Marrakech with one transit buffer night.",
    details: [
      "Rabat or Casablanca arrival",
      "Fes plus Marrakech",
      "Best for rail-friendly travel",
    ],
  },
  {
    label: "8 days",
    title: "North and blue streets",
    description:
      "Build a relaxed route around Tangier, Tetouan, and Chefchaouen if you want a cooler north-focused trip.",
    details: ["Tangier base", "Chefchaouen reset", "Best for slower travel"],
  },
  {
    label: "10 days",
    title: "Classic city to desert route",
    description:
      "Move from Marrakech through the south toward Merzouga, then return with fewer hotel changes at the end.",
    details: [
      "Marrakech start",
      "Ait Benhaddou or Dades stop",
      "Best for Sahara plans",
    ],
  },
];

export const essentials: FeatureItem[] = [
  {
    label: "Season",
    title: "When to go",
    description:
      "Spring and autumn are the easiest windows for combining city walks, trains, and desert nights.",
    details: [
      "March to May is reliable",
      "September to November is equally strong",
      "Summer inland heat rises fast",
    ],
  },
  {
    label: "Transport",
    title: "Getting around",
    description:
      "Trains work well between major cities, while buses and drivers become more useful for mountain or desert routes.",
    details: [
      "Book trains early for comfort",
      "Pad long transit days",
      "Use one overnight only if needed",
    ],
  },
  {
    label: "Budget",
    title: "Spending pace",
    description:
      "Costs can stay moderate if you keep a few anchor bases and avoid moving every day.",
    details: ["Riads vary by city and season", "Cash still matters", "Tours drive the biggest jumps"],
  },
  {
    label: "Culture",
    title: "Solo travel norms",
    description:
      "Dress respectfully, stay calm in busy medinas, and trust slower, confident movement over rushed decisions.",
    details: [
      "Modest layers go a long way",
      "Use official taxis when possible",
      "Learn a few French or Arabic basics",
    ],
  },
];

export const authBenefits: FeatureItem[] = [
  {
    label: "Saved plans",
    title: "Keep route drafts in one place",
    description:
      "An account flow makes it easier to return to unfinished itineraries without rebuilding the same shortlist.",
    details: ["Save favorite cities", "Track versioned trips", "Return on another device"],
  },
  {
    label: "Future features",
    title: "Grow the planner without touching public routes",
    description:
      "Auth is isolated so saved notes, budgets, and checklists can land here later with minimal layout changes.",
    details: ["Scoped account pages", "Clear route ownership", "Easy server action entry point"],
  },
];

export const cityPlanningTips: SimpleNote[] = [
  {
    title: "Two or three bases is enough",
    description:
      "For one week, limit the trip to a few anchors instead of turning every day into a transfer.",
  },
  {
    title: "Mix energy levels",
    description:
      "Pair a busy city like Marrakech or Fes with one slower stop such as Essaouira or Chefchaouen.",
  },
  {
    title: "Treat the desert as a commitment",
    description:
      "Merzouga is worth it, but only if you are comfortable dedicating several route segments to get there.",
  },
];

export const tripPlanningNotes: SimpleNote[] = [
  {
    title: "Anchor the arrival city first",
    description:
      "Lock in where you land and depart before trying to fit every highlight into one loop.",
  },
  {
    title: "Protect one light day",
    description:
      "Solo trips feel better when at least one day has no big transfer and no major timed booking.",
  },
  {
    title: "Reduce one-stop hotel nights",
    description:
      "If a stop is only there for transit, consider a day trip or a longer transfer instead of another check-in.",
  },
];

export const bookingChecklist: SimpleNote[] = [
  {
    title: "First night stay",
    description:
      "Book the arrival riad or hotel early so the trip starts with clear transfer instructions and low friction.",
  },
  {
    title: "Long-distance transport",
    description:
      "Reserve trains, buses, or a desert transfer once the city order is fixed, especially in peak seasons.",
  },
  {
    title: "High-demand experiences",
    description:
      "If a hammam, cooking class, or desert camp is non-negotiable, schedule it before filling the rest of the days.",
  },
];
