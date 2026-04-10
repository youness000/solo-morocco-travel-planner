import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { FeatureCard } from "@/components/ui/feature-card";
import { PageIntro } from "@/components/ui/page-intro";
import { authBenefits } from "@/lib/content/morocco";

export const metadata: Metadata = {
  title: "Auth",
};

const authActions = [
  {
    label: "Sign in",
    title: "Return to saved routes",
    description:
      "Use this side of the screen for email or magic-link sign in when you wire the Supabase actions.",
    details: [
      "Reconnect with existing trip drafts",
      "Keep city lists synced across sessions",
      "Swap in a server action later without changing the layout",
    ],
  },
  {
    label: "Create account",
    title: "Start planning with an account",
    description:
      "This card is ready for a lightweight sign-up flow when you want saved favorites, notes, or itinerary history.",
    details: [
      "Ideal place for onboarding copy",
      "Supports email-password or magic links",
      "Keeps auth UI isolated from public pages",
    ],
  },
];

export default function AuthPage() {
  return (
    <div className="space-y-10">
      <PageIntro
        eyebrow="Auth route"
        title="A dedicated space for sign in, sign up, and saved plans."
        description="The structure is intentionally simple so you can connect Supabase next without refactoring the public travel pages."
        centered
        actions={
          <>
            <ButtonLink href="/trips">See trip ideas</ButtonLink>
            <ButtonLink href="/cities" variant="secondary">
              Browse cities
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-3xl text-foreground">
            What this route can own
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            Your Supabase browser and server helpers already live in{" "}
            <code className="rounded bg-surface-muted px-2 py-1 text-sm">
              lib/supabase
            </code>
            , so this page only needs the actions and form fields when you are
            ready.
          </p>

          <div className="mt-6 grid gap-5">
            {authBenefits.map((benefit) => (
              <FeatureCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </section>

        <div className="grid gap-6">
          {authActions.map((action) => (
            <FeatureCard key={action.title} {...action} />
          ))}
        </div>
      </div>
    </div>
  );
}
