import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Contact — LookerSight",
  description: "Get in touch with the LookerSight editorial team.",
};

// Placeholder until a real inbox exists -- intentionally not a live mailto link.
// Swap CONTACT_EMAIL for the real address and turn the span below into a
// `<a href={`mailto:${CONTACT_EMAIL}`}>` once it's set up.
const CONTACT_EMAIL_PENDING = true;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <SectionHeading eyebrow="Get in touch" title="Contact" />
      <div className="mt-8 space-y-5 text-base leading-relaxed text-soft-gray">
        <p>
          Questions about a review, a correction to suggest, or a product you think we should look at — we&rsquo;d
          like to hear from you.
        </p>
        {CONTACT_EMAIL_PENDING ? (
          <p className="rounded-md border border-sand bg-white px-4 py-3 text-sm text-charcoal">
            Our contact inbox is being set up. Check back shortly for a direct email address.
          </p>
        ) : null}
      </div>
    </div>
  );
}
