import type { ReactNode } from "react";
import { splitParagraphs } from "./utils";

export const LINK_CLASS = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";

/** Turns every "official website" mention in `text` into a link to the product's /go/ redirect. */
export function linkify(text: string, href: string) {
  const parts = text.split(/(official website)/i);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    /^official website$/i.test(part) ? (
      <a key={i} href={href} rel="nofollow sponsored" className={LINK_CLASS}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export function Prose({ text, href, className = "" }: { text: string; href: string; className?: string }) {
  return (
    <div className={`space-y-4 text-base leading-relaxed text-charcoal ${className}`}>
      {splitParagraphs(text).map((p, i) => (
        <p key={i}>{linkify(p, href)}</p>
      ))}
    </div>
  );
}

/** Consistent section shell: top rule, alternating tint, and one of two reading widths. */
export function ReviewSection({
  id,
  width = "prose",
  tint = false,
  className = "",
  children,
}: {
  id?: string;
  width?: "prose" | "wide";
  tint?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`border-t border-sand py-14 md:py-16 ${tint ? "bg-white" : ""} ${className}`}>
      <div className={`mx-auto px-6 ${width === "wide" ? "max-w-5xl" : "max-w-3xl"}`}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{children}</p>;
}

export function SectionTitle({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-charcoal md:text-3xl">{children}</h2>
      {subtitle && <p className="mt-2 text-base text-soft-gray">{subtitle}</p>}
    </div>
  );
}
