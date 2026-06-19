import type { ReactNode } from "react";
import Link from "next/link";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  target?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  target,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  const variants = {
    primary:
      "bg-primary text-primary-foreground hover:bg-green-600 hover:shadow-lg hover:shadow-green-500/25 hover:-translate-y-0.5",
    secondary:
      "border border-border text-foreground hover:border-primary hover:text-primary hover:-translate-y-0.5",
  };

  const isExternal = href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel");

  if (isExternal) {
    return (
      <a
        href={href}
        target={target ?? "_blank"}
        rel="noopener noreferrer"
        className={`${base} ${variants[variant]} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
