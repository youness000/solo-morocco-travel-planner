export type TravelStyle = "balanced" | "culture" | "adventure" | "relaxed";

export type BudgetLevel = "budget" | "mid-range" | "premium";

export type ActivityType =
  | "sightseeing"
  | "food"
  | "wellness"
  | "nature"
  | "shopping"
  | "transport"
  | "stay";

export type TransportMode =
  | "walk"
  | "train"
  | "bus"
  | "private-transfer"
  | "flight"
  | "ferry";

export type EssentialCategory =
  | "planning"
  | "transport"
  | "packing"
  | "safety"
  | "budget"
  | "documents";

export type BudgetCategory =
  | "stay"
  | "transport"
  | "food"
  | "activities"
  | "wellness"
  | "misc";

export type PriorityLevel = "low" | "medium" | "high";

export type City = {
  id: string;
  slug: string;
  name: string;
  region: string;
  summary: string;
  recommendedDays: number;
  imageUrl: string | null;
  bestFor: string[];
  highlights: string[];
  createdAt: string;
};

export type Activity = {
  id: string;
  title: string;
  description: string;
  type: ActivityType;
  cityId?: string;
  dayNumber: number;
  estimatedCostMad?: number;
  timeOfDay?: "morning" | "afternoon" | "evening";
};

export type TransportSegment = {
  id: string;
  fromCity: string;
  toCity: string;
  mode: TransportMode;
  durationHours: number;
  notes?: string;
  estimatedCostMad?: number;
  departureDay?: number;
};

export type TripDay = {
  dayNumber: number;
  title: string;
  summary: string;
  cityName: string;
  activities: Activity[];
  transport?: TransportSegment | null;
};

export type BudgetItem = {
  id: string;
  label: string;
  category: BudgetCategory;
  amountMad: number;
  notes?: string;
};

export type Essential = {
  id: string;
  title: string;
  description: string;
  category: EssentialCategory;
  priority: PriorityLevel;
  completed?: boolean;
};

export type Trip = {
  id: string;
  title: string;
  totalDays: number;
  travelStyle: TravelStyle;
  budgetLevel: BudgetLevel;
  summary?: string | null;
  createdAt: string;
  days?: TripDay[];
  budgetItems?: BudgetItem[];
};
