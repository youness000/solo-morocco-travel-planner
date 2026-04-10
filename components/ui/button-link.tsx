import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const variantClasses = {
  primary:
    "bg-accent text-white shadow-sm hover:bg-accent-strong hover:text-white",
  secondary:
    "border border-border bg-white/80 text-foreground hover:border-accent hover:text-accent",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const classes = [
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition",
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
