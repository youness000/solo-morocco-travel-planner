import Link from "next/link";

type FeatureCardProps = {
  label?: string;
  title: string;
  description: string;
  details?: string[];
  href?: string;
  hrefLabel?: string;
  className?: string;
};

export function FeatureCard({
  label,
  title,
  description,
  details = [],
  href,
  hrefLabel = "Open",
  className = "",
}: FeatureCardProps) {
  const classes = [
    "rounded-3xl border border-border bg-surface p-6 shadow-sm",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes}>
      {label ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
          {label}
        </p>
      ) : null}

      <h3 className="mt-3 font-display text-3xl text-foreground">{title}</h3>
      <p className="mt-3 text-base leading-7 text-muted">{description}</p>

      {details.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {details.map((detail) => (
            <li
              key={detail}
              className="rounded-full bg-surface-muted px-3 py-2 text-sm text-muted"
            >
              {detail}
            </li>
          ))}
        </ul>
      ) : null}

      {href ? (
        <Link
          href={href}
          className="mt-5 inline-flex text-sm font-semibold text-accent transition hover:text-accent-strong"
        >
          {hrefLabel}
        </Link>
      ) : null}
    </article>
  );
}
