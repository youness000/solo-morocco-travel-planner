import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { FeatureCard } from "@/components/ui/feature-card";
import { PageIntro } from "@/components/ui/page-intro";
import { bookingChecklist, essentials } from "@/lib/content/morocco";

export const metadata: Metadata = {
  title: "Essentials",
};

export default function EssentialsPage() {
  return (
    <Container className="space-y-12 py-16 sm:py-20">
      <PageIntro
        eyebrow="Trip prep"
        title="Handle the practical details early and travel lighter."
        description="A simple checklist keeps solo travel smoother, especially when your route spans trains, buses, coastal weather, and desert nights."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {essentials.map((item) => (
          <FeatureCard key={item.title} {...item} />
        ))}
      </div>

      <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-3xl text-foreground">
          First bookings to lock in
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {bookingChecklist.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl bg-surface-muted p-5"
            >
              <h3 className="text-base font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
