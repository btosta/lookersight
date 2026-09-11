import { ReviewSection, SectionTitle } from "./primitives";
import { splitOnDash } from "./utils";

export function FindingsGrid({ findings }: { findings: string[] }) {
  const items = findings.slice(0, 5);
  return (
    <ReviewSection width="wide">
      <SectionTitle subtitle="The short version">What We Found</SectionTitle>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((finding, i) => {
          const { title, body } = splitOnDash(finding);
          return (
            <div key={i} className="rounded-xl border border-sand bg-white p-5">
              <span className="text-sm font-medium text-dusty-blue">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 text-base font-semibold leading-snug text-charcoal">{title}</p>
              {body && <p className="mt-1.5 text-sm leading-relaxed text-soft-gray">{body}</p>}
            </div>
          );
        })}
      </div>
    </ReviewSection>
  );
}
