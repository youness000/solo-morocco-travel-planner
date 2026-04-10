import type { City } from "@/lib/types/planner";

type CityCardProps = {
  city: City;
};

export function CityCard({ city }: CityCardProps) {
  return (
    <article className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
            {city.region}
          </p>
          <h2 className="mt-3 font-display text-3xl text-foreground">
            {city.name}
          </h2>
        </div>
        <span className="rounded-full bg-surface-muted px-3 py-2 text-sm font-medium text-muted">
          {city.recommendedDays} days
        </span>
      </div>

      <p className="mt-4 text-base leading-7 text-muted">{city.summary}</p>

      {city.bestFor.length > 0 ? (
        <div className="mt-5">
          <p className="text-sm font-semibold text-foreground">Best for</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {city.bestFor.map((item) => (
              <li
                key={item}
                className="rounded-full bg-accent-soft px-3 py-2 text-sm text-accent-strong"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {city.highlights.length > 0 ? (
        <div className="mt-5">
          <p className="text-sm font-semibold text-foreground">Highlights</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
            {city.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}
