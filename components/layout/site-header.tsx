import Link from "next/link";
import { navigationItems } from "@/lib/content/navigation";
import { Container } from "./container";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-white/70">
      <Container className="flex flex-col gap-6 py-5 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-strong">
            Planner
          </p>
          <p className="font-display text-4xl leading-none text-foreground">
            Solo Morocco
          </p>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-2 text-sm font-medium text-muted"
        >
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 transition hover:bg-surface-muted hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
