import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { FeatureCard } from "@/components/ui/feature-card";
import { PageIntro } from "@/components/ui/page-intro";
import { SavedTripCard } from "@/components/trips/saved-trip-card";
import { TripCreationForm } from "@/components/trips/trip-creation-form";
import { tripPlanningNotes, trips } from "@/lib/content/morocco";
import { getTrips } from "@/lib/data/trips";

export const metadata: Metadata = {
  title: "Trips",
};

export default async function TripsPage() {
  const { trips: savedTrips, error } = await getTrips();

  return (
    <Container className="space-y-12 py-16 sm:py-20">
      <PageIntro
        eyebrow="Starter itineraries"
        title="Draft a route, then save it to Supabase."
        description="Use the sample itineraries for inspiration, then create your own trip with a lightweight form that posts through a Next.js server action."
      />

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-3xl text-foreground">
            Create a trip draft
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Capture the shape of the trip first: name it, choose the pace, and
            set the budget expectation.
          </p>

          <div className="mt-6">
            <TripCreationForm />
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-3xl text-foreground">
            Saved trips
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Recent drafts are rendered from Supabase so the planning list stays
            current after each save.
          </p>

          <div className="mt-6 grid gap-4">
            {error ? (
              <p className="text-sm leading-6 text-accent-strong">
                The trips table is not ready yet. Run the SQL in
                <code className="mx-2 rounded bg-surface-muted px-2 py-1 text-sm">
                  supabase/seed.sql
                </code>
                and confirm public insert and select policies.
              </p>
            ) : savedTrips.length > 0 ? (
              savedTrips.map((trip) => (
                <SavedTripCard key={trip.id} trip={trip} />
              ))
            ) : (
              <p className="text-sm leading-6 text-muted">
                No saved trips yet. Create the first one from the form.
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        {trips.map((trip) => (
          <FeatureCard key={trip.title} {...trip} />
        ))}
      </div>

      <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-3xl text-foreground">
          How to adapt any route
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {tripPlanningNotes.map((note) => (
            <article
              key={note.title}
              className="rounded-2xl bg-surface-muted p-5"
            >
              <h3 className="text-base font-semibold text-foreground">
                {note.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {note.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
