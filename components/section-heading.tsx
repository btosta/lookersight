export function SectionHeading({
  eyebrow,
  title,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal">{title}</h2>
    </div>
  );
}
