import type { Trip } from "@/lib/types/planner";

type SavedTripCardProps = {
  trip: Trip;
};

export function SavedTripCard({ trip }: SavedTripCardProps) {
  return (
    <article className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-surface-muted px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {trip.travelStyle}
        </span>
        <span className="rounded-full bg-accent-soft px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent-strong">
          {trip.budgetLevel}
        </span>
      </div>

      <h3 className="mt-4 font-display text-3xl text-foreground">
        {trip.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-muted">
        {trip.totalDays} days planned
        {trip.summary ? ` • ${trip.summary}` : ""}
      </p>
    </article>
  );
}
