import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Privacy Policy — LookerSight",
  description: "How LookerSight handles your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" />
      <div className="mt-8 space-y-5 text-base leading-relaxed text-soft-gray">
        <p>
          Our full Privacy Policy is being finalized and will be published here before LookerSight opens to the
          public. It will explain what information we collect, how it&rsquo;s used, and the choices available to
          you.
        </p>
      </div>
    </div>
  );
}
