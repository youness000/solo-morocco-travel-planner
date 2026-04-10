"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  createTrip,
  initialTripFormState,
} from "@/app/(site)/trips/actions";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Saving..." : "Save trip"}
    </button>
  );
}

export function TripCreationForm() {
  const [state, formAction] = useActionState(createTrip, initialTripFormState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-foreground sm:col-span-2">
          <span>Title</span>
          <input
            type="text"
            name="title"
            required
            placeholder="Ten calm days from Marrakech to the coast"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition placeholder:text-muted focus:border-accent"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-foreground">
          <span>Total days</span>
          <input
            type="number"
            name="totalDays"
            min={1}
            max={30}
            defaultValue={7}
            required
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-foreground">
          <span>Travel style</span>
          <select
            name="travelStyle"
            defaultValue="balanced"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
          >
            <option value="balanced">Balanced</option>
            <option value="culture">Culture</option>
            <option value="adventure">Adventure</option>
            <option value="relaxed">Relaxed</option>
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium text-foreground sm:col-span-2">
          <span>Budget level</span>
          <select
            name="budgetLevel"
            defaultValue="mid-range"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
          >
            <option value="budget">Budget</option>
            <option value="mid-range">Mid-range</option>
            <option value="premium">Premium</option>
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p
          aria-live="polite"
          className={`text-sm ${
            state.status === "error" ? "text-accent-strong" : "text-muted"
          }`}
        >
          {state.message || "Trips are saved through a Next.js server action."}
        </p>
        <SubmitButton />
      </div>
    </form>
  );
}
