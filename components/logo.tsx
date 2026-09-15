import Link from "next/link";

/**
 * The approved "06.5" icon mark. Each variant is a fixed-color vector (not currentColor --
 * the gradients are baked in), so it's referenced as an external file rather than inlined:
 * both variants define same-named gradient ids (e.g. "lens"), and header + footer both
 * render on every page, so inlining both raw <svg> markups into the same DOM would collide.
 */
export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const color = variant === "light" ? "text-white" : "text-navy";
  const iconSrc = variant === "light" ? "/logo-icon-reversed.svg" : "/logo-icon-light.svg";
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${color}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={iconSrc} alt="" width={28} height={28} className="shrink-0" />
      <span className="text-lg font-semibold tracking-tight">LOOKERSIGHT</span>
    </Link>
  );
}
