import type { Metadata } from "next";
import { CityCard } from "@/components/cities/city-card";
import { Container } from "@/components/layout/container";
import { PageIntro } from "@/components/ui/page-intro";
import { getCities } from "@/lib/data/cities";
import { cityPlanningTips } from "@/lib/content/morocco";

export const metadata: Metadata = {
  title: "Cities",
};

export default async function CitiesPage() {
  const { cities, error } = await getCities();

  return (
    <Container className="space-y-12 py-16 sm:py-20">
      <PageIntro
        eyebrow="City guide"
        title="Choose cities from Supabase seed data."
        description="This page now reads destination data on the server, so the travel planner can grow from a real content source instead of route-local placeholders."
      />

      {error ? (
        <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
          <h2 className="font-display text-3xl text-foreground">
            Supabase needs seed data
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            The cities query could not load yet. Run the SQL in
            <code className="mx-2 rounded bg-surface-muted px-2 py-1 text-sm">
              supabase/seed.sql
            </code>
            and confirm your public select policy for the
            <code className="mx-2 rounded bg-surface-muted px-2 py-1 text-sm">
              cities
            </code>
            table.
          </p>
        </section>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {cities.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
      )}

      <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-3xl text-foreground">
          Keep your city mix simple
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cityPlanningTips.map((tip) => (
            <article
              key={tip.title}
              className="rounded-2xl bg-surface-muted p-5"
            >
              <h3 className="text-base font-semibold text-foreground">
                {tip.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {tip.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
