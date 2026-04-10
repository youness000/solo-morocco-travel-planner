import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/types/supabase";
import type { City } from "@/lib/types/planner";

type CityRow = Database["public"]["Tables"]["cities"]["Row"];

function mapCity(row: CityRow): City {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    region: row.region,
    summary: row.summary,
    recommendedDays: row.recommended_days,
    imageUrl: row.image_url,
    bestFor: row.best_for ?? [],
    highlights: row.highlights ?? [],
    createdAt: row.created_at,
  };
}

export async function getCities() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cities")
    .select("*")
    .order("recommended_days", { ascending: true })
    .order("name", { ascending: true });

  return {
    cities: (data ?? []).map(mapCity),
    error: error?.message ?? null,
  };
}
