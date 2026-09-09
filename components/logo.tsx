import Link from "next/link";

/**
 * Placeholder logo mark. The approved "Fusion" symbol (geometric + soft lens depth,
 * abstract L + lens, not a literal eye/camera/medical symbol) isn't available as a
 * final asset yet -- this renders a simple geometric placeholder in its slot so the
 * real SVG can be dropped in later without touching layout. Do not replace this with
 * an invented logo concept.
 */
function SymbolPlaceholder() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
      <circle cx="14" cy="14" r="12.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="14" cy="14" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const color = variant === "light" ? "text-white" : "text-navy";
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${color}`}>
      <SymbolPlaceholder />
      <span className="text-lg font-semibold tracking-tight">LOOKERSIGHT</span>
    </Link>
  );
}
