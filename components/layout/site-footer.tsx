import Link from "next/link";
import { navigationItems } from "@/lib/content/navigation";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white/70">
      <Container className="flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-strong">
            Solo Morocco Travel Planner
          </p>
          <p className="max-w-xl text-sm leading-6 text-muted">
            Starter structure for public planning pages now, with room to plug in
            Supabase-powered saved trips later.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-2 text-sm font-medium text-muted"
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
    </footer>
  );
}
