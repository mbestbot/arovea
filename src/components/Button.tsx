import Link from "next/link";
import type { ReactNode } from "react";

type CommonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "inverted";
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
};

const variants = {
  primary:
    "bg-accent text-white shadow-sm shadow-accent/25 hover:bg-charcoal-2 hover:shadow-md hover:shadow-accent/30 focus-visible:outline-accent",
  secondary:
    "bg-ink text-white hover:bg-charcoal focus-visible:outline-charcoal",
  ghost:
    "bg-transparent text-inherit border border-current/25 hover:border-current/60 hover:bg-current/5",
  inverted:
    "bg-white text-ink shadow-sm shadow-black/20 hover:bg-white/90 focus-visible:outline-white",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  target,
  rel,
}: ButtonAsLink) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ease-out outline-offset-2 active:scale-[0.98] ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
