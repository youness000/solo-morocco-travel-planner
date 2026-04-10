import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center py-16">
      <Container className="space-y-6">
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-border bg-white/80 px-4 py-2 text-sm font-medium text-muted transition hover:border-accent hover:text-accent"
        >
          Back to planner
        </Link>
        {children}
      </Container>
    </main>
  );
}
