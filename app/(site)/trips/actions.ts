"use server";

import { refresh, revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { BudgetLevel, TravelStyle } from "@/lib/types/planner";

export type TripFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialTripFormState: TripFormState = {
  status: "idle",
  message: "",
};

const travelStyles: TravelStyle[] = [
  "balanced",
  "culture",
  "adventure",
  "relaxed",
];

const budgetLevels: BudgetLevel[] = ["budget", "mid-range", "premium"];

function isTravelStyle(value: string): value is TravelStyle {
  return travelStyles.includes(value as TravelStyle);
}

function isBudgetLevel(value: string): value is BudgetLevel {
  return budgetLevels.includes(value as BudgetLevel);
}

export async function createTrip(
  _previousState: TripFormState,
  formData: FormData
): Promise<TripFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const totalDaysValue = Number(formData.get("totalDays"));
  const travelStyleValue = String(formData.get("travelStyle") ?? "");
  const budgetLevelValue = String(formData.get("budgetLevel") ?? "");

  if (!title) {
    return {
      status: "error",
      message: "Add a title before saving the trip.",
    };
  }

  if (!Number.isInteger(totalDaysValue) || totalDaysValue < 1 || totalDaysValue > 30) {
    return {
      status: "error",
      message: "Total days must be a whole number between 1 and 30.",
    };
  }

  if (!isTravelStyle(travelStyleValue) || !isBudgetLevel(budgetLevelValue)) {
    return {
      status: "error",
      message: "Choose a valid travel style and budget level.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("trips").insert({
    title,
    total_days: totalDaysValue,
    travel_style: travelStyleValue,
    budget_level: budgetLevelValue,
    summary: `${travelStyleValue} trip planned at a ${budgetLevelValue} pace.`,
  });

  if (error) {
    return {
      status: "error",
      message: "Supabase could not save this trip yet. Check the trips table and RLS policies.",
    };
  }

  revalidatePath("/trips");
  refresh();

  return {
    status: "success",
    message: `Saved "${title}" to Supabase.`,
  };
}
