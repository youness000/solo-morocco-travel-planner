import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  centered?: boolean;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  actions,
  centered = false,
}: PageIntroProps) {
  return (
    <section
      className={`flex flex-col gap-4 ${
        centered ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <p className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-accent-strong">
        {eyebrow}
      </p>
      <div className={`space-y-4 ${centered ? "max-w-3xl" : "max-w-2xl"}`}>
        <h1 className="font-display text-5xl leading-tight text-foreground sm:text-6xl">
          {title}
        </h1>
        <p className="text-base leading-7 text-muted sm:text-lg">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </section>
  );
}
