import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";
import { FeatureCard } from "@/components/ui/feature-card";
import { PageIntro } from "@/components/ui/page-intro";
import { cities, essentials, homeStats, trips } from "@/lib/content/morocco";

export const metadata: Metadata = {
  title: "Home",
};

const plannerFeatures = [
  {
    label: "Cities",
    title: "Supabase-backed city planning",
    description:
      "Use database seed data for destination cards instead of hardcoded route-only content.",
    details: [
      "Server-rendered reads",
      "Easy to seed and extend",
      "Clean card-based UI",
    ],
  },
  {
    label: "Trips",
    title: "A simple trip creation workflow",
    description:
      "Capture title, duration, style, and budget with a minimal form that posts through a server action.",
    details: ["Responsive form", "Typed actions", "Supabase inserts"],
  },
  {
    label: "Essentials",
    title: "Modular planning content",
    description:
      "Keep practical guidance and planning surfaces separate, so new features land without route sprawl.",
    details: ["Typed content", "Shared components", "Clear route ownership"],
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16 pb-16 sm:space-y-20">
      <section className="border-b border-border">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <PageIntro
            eyebrow="Solo Morocco Travel Planner"
            title="Plan a Morocco trip with structure first, details second."
            description="A minimal planning workspace for browsing cities, sketching itineraries, checking essentials, and saving trip ideas without clutter."
            actions={
              <>
                <ButtonLink href="/trips">Create a trip</ButtonLink>
                <ButtonLink href="/cities" variant="secondary">
                  Browse cities
                </ButtonLink>
              </>
            }
          />

          <div className="rounded-[2rem] border border-border bg-white/80 p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-strong">
              Planning snapshot
            </p>
            <h2 className="mt-4 font-display text-4xl text-foreground">
              A calm way to move from ideas to booked routes.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Start with a few anchor cities, choose a travel pace, then save a
              draft trip when the shape feels right.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {homeStats.map((stat) => (
              <article
                key={stat.label}
                className="rounded-3xl border border-border bg-surface-muted p-5"
              >
                <p className="text-3xl font-semibold text-accent">{stat.value}</p>
                <h2 className="mt-2 text-base font-semibold text-foreground">
                  {stat.label}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {stat.description}
                </p>
              </article>
            ))}
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-strong">
              Core features
            </p>
            <h2 className="font-display text-4xl text-foreground">
              Built to stay simple as the planner grows.
            </h2>
            <p className="text-base leading-7 text-muted">
              The structure is intentionally modular: shared UI, typed data, and
              focused routes rather than one oversized page.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {plannerFeatures.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-strong">
                Cities
              </p>
              <h2 className="font-display text-4xl text-foreground">
                Pick anchor stops with very different energy.
              </h2>
              <p className="text-base leading-7 text-muted">
                The easiest solo itineraries combine one busy base, one slower
                reset, and one experience-led stop.
              </p>
            </div>
            <ButtonLink href="/cities" variant="secondary">
              See all cities
            </ButtonLink>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {cities.slice(0, 3).map((city) => (
              <FeatureCard key={city.title} {...city} />
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-strong">
                Trips
              </p>
              <h2 className="font-display text-4xl text-foreground">
                Start from a route skeleton, then tune the pace.
              </h2>
              <p className="text-base leading-7 text-muted">
                These sample itineraries are sized for solo travelers who want
                momentum without spending every day in transit.
              </p>
            </div>
            <ButtonLink href="/trips" variant="secondary">
              View routes
            </ButtonLink>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {trips.slice(0, 2).map((trip) => (
              <FeatureCard key={trip.title} {...trip} />
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-strong">
                Essentials
              </p>
              <h2 className="font-display text-4xl text-foreground">
                Keep the practical pieces easy to review.
              </h2>
              <p className="text-base leading-7 text-muted">
                Budget, transport, cultural norms, and seasonality matter just as
                much as the route itself.
              </p>
            </div>
            <ButtonLink href="/essentials" variant="secondary">
              Open essentials
            </ButtonLink>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {essentials.slice(0, 3).map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <div className="rounded-[2rem] border border-border bg-surface px-6 py-8 shadow-sm sm:px-8 sm:py-10">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-strong">
                  Ready to start
                </p>
                <h2 className="mt-3 font-display text-4xl text-foreground">
                  Create a draft trip and keep refining from there.
                </h2>
                <p className="mt-3 text-base leading-7 text-muted">
                  The trip form is already connected to Supabase, so you can move
                  from browsing to saving without adding extra plumbing first.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/trips">Open trip builder</ButtonLink>
                <ButtonLink href="/auth" variant="secondary">
                  See auth route
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
