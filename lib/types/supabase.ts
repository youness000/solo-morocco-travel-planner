import type { BudgetLevel, TravelStyle } from "./planner";

export type Database = {
  public: {
    Tables: {
      cities: {
        Row: {
          id: string;
          slug: string;
          name: string;
          region: string;
          summary: string;
          recommended_days: number;
          image_url: string | null;
          best_for: string[] | null;
          highlights: string[] | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          region: string;
          summary: string;
          recommended_days: number;
          image_url?: string | null;
          best_for?: string[] | null;
          highlights?: string[] | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["cities"]["Insert"]>;
        Relationships: [];
      };
      trips: {
        Row: {
          id: string;
          title: string;
          total_days: number;
          travel_style: TravelStyle;
          budget_level: BudgetLevel;
          summary: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          total_days: number;
          travel_style: TravelStyle;
          budget_level: BudgetLevel;
          summary?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["trips"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
