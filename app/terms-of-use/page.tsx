import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Terms of Use — LookerSight",
  description: "The terms governing use of the LookerSight website.",
};

export default function TermsOfUsePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <SectionHeading eyebrow="Legal" title="Terms of Use" />
      <div className="mt-8 space-y-5 text-base leading-relaxed text-soft-gray">
        <p>
          Our full Terms of Use are being finalized and will be published here before LookerSight opens to the
          public.
        </p>
      </div>
    </div>
  );
}
