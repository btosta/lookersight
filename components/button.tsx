import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "outline" | "outline-light" | "solid" | "solid-light";

const variants: Record<Variant, string> = {
  outline: "border border-navy text-navy hover:bg-navy hover:text-white",
  "outline-light": "border border-white text-white hover:bg-white hover:text-navy",
  solid: "bg-navy text-white hover:bg-charcoal",
  "solid-light": "bg-white text-navy hover:bg-off-white",
};

export function CtaLink({
  href,
  variant = "outline",
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-150 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
