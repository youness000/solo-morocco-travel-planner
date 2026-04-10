import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/types/supabase";
import type { Trip } from "@/lib/types/planner";

type TripRow = Database["public"]["Tables"]["trips"]["Row"];

function mapTrip(row: TripRow): Trip {
  return {
    id: row.id,
    title: row.title,
    totalDays: row.total_days,
    travelStyle: row.travel_style,
    budgetLevel: row.budget_level,
    summary: row.summary,
    createdAt: row.created_at,
  };
}

export async function getTrips() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("trips")
    .select("*")
    .order("created_at", { ascending: false });

  return {
    trips: (data ?? []).map(mapTrip),
    error: error?.message ?? null,
  };
}
